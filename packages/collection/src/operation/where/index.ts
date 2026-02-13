import {
  getLength,
  hasOwn,
  isArray,
  isObject,
  promise,
  promiseAll
} from '@dswda/shared';
import {
  CustomCursor,
  IDBCursorDirection,
  IDBCursorDirectionType,
  openCursor,
  openIndex
} from '../../definition/store';
import { WhereRaw, WhereUpleToRaw } from './help';
import { WhereField, WhereUple, Where, JoinType } from '@dswda/types';
import { createRange } from '../../definition/range';
import TempTable from '../TempTable';
import { isRightJoin } from '../../common/utils';

export class WhereManager {
  scheduler: (
    cursor: CustomCursor,
    whereRaw: Array<WhereRaw>,
    JoinType: JoinType
  ) => Promise<Array<object>> = async (...args: any[]) => [];

  constructor(
    public whereList: Where,
    public store: IDBObjectStore,
    public joinType: JoinType = JoinType.INNER_JOIN,
    public tempTable: TempTable | undefined,
    scheduler: (
      cursor: CustomCursor,
      whereRaw: Array<WhereRaw>,
      joinType: JoinType
    ) => Promise<Array<object>>
  ) {
    this.scheduler = scheduler.bind(this);
  }

  execute() {
    return this.executeWhereListLogic(this.whereList);
  }

  executeWhereListLogic(whereList: Where): Promise<Array<any>> {
    const promises: Array<any> = [];

    function mergeTableData(tableData: Array<any>) {
      // 合并数据
      if (isArray(tableData) && getLength(tableData)) {
        if (tableData.length === 1) {
          // 没有where or
          return tableData[0];
        }

        const data: Array<any> = tableData.reduce(
          (pre, current) => pre.concat(current),
          []
        );
        return data;
      } else {
        return [];
      }
    }

    for (let index = 0; index < whereList.length; index++) {
      const where = whereList[index];
      promises.push(this.handleWhereLogic(where));
    }
    return promiseAll(promises).then(mergeTableData);
  }

  checkTheOrderOfTheTable(whereRaw: WhereRaw): WhereRaw {
    if (!whereRaw) return whereRaw;
    if (
      whereRaw.kStore === this.store.name &&
      whereRaw.vStore === this.store.name
    ) {
      return whereRaw;
    }
    if (!whereRaw.kStore && !whereRaw.vStore) {
      return whereRaw;
    }
    if (
      whereRaw.vStore === this.store.name ||
      whereRaw.kStore !== this.store.name
    ) {
      const tmpStore = whereRaw.kStore;
      whereRaw.kStore = whereRaw.vStore;
      whereRaw.vStore = tmpStore;
      const tmpName = whereRaw.k;
      whereRaw.k = whereRaw.v;
      whereRaw.v = tmpName;
    }
    return whereRaw;
  }

  findSimpleRaw(whereRawList: Array<WhereRaw>): WhereRaw | undefined {
    let simpleRaw;
    for (let index = 0; index < whereRawList.length; index++) {
      const raw = whereRawList[index];
      if (raw.originValue && raw.k) {
        simpleRaw = raw;
        whereRawList.splice(index, 1);
        return simpleRaw;
      }
    }
    return simpleRaw;
  }

  handleWhereLogic(
    where: WhereUple,
    direction: IDBCursorDirection = IDBCursorDirectionType.NEXT
  ) {
    return promise<Array<object>>((res, rej) => {
      let range: IDBKeyRange | null = null;

      let whereRawList = WhereUpleToRaw(where, this.store.name);
      whereRawList = whereRawList.map(whereRaw =>
        this.checkTheOrderOfTheTable(whereRaw)
      );
      const simpleRaw: WhereRaw | undefined = this.findSimpleRaw(whereRawList);

      const validateCursorData = async (cursor: CustomCursor) => {
        const result = await this.validateCursorData(whereRawList, cursor);
        return result;
      };
      if (simpleRaw && this.tempTable && this.tempTable.tableSize() < 2) {
        range = createRange({
          attr: simpleRaw.attr,
          value: simpleRaw.originValue
        });
        if (!range || simpleRaw.vStore) {
          // 如果fist的attr为特殊操作符，则无法创建range，那么就要再加进来,在validateCursorData中继续判断
          whereRawList.unshift(simpleRaw);
          range = null;
        }
        openCursor
          .call(
            openIndex(this.store, simpleRaw.k),
            this.joinType,
            validateCursorData,
            range,
            direction
          )
          .then(res)
          .catch(rej);
      } else {
        simpleRaw && whereRawList.unshift(simpleRaw);
        openCursor
          .call(this.store, this.joinType, validateCursorData, null, direction)
          .then(res)
          .catch(rej);
      }
    });
  }

  /**
   * 验证打开游标内的数据，
   * 1. 验证上层传递过来的scheduler
   * 2. 验证and的where条件
   * @param value
   */
  private async validateCursorData(
    whereRawList: Array<WhereRaw>,
    cursor: CustomCursor
  ): Promise<Array<object>> {
    let status = true;
    const value = cursor.cursorValue;

    if (!getLength(whereRawList)) {
      const result = await this.scheduler(cursor, [], this.joinType);
      return result;
    }

    const normalWhere: Array<WhereRaw> = [];
    const whereToassociateATable: Array<WhereRaw> = [];

    for (let index = 0; index < whereRawList.length; index++) {
      const whereRaw = whereRawList[index];
      if (whereRaw.vStore) {
        whereToassociateATable.push(whereRaw);
      } else {
        normalWhere.push(whereRaw);
      }
    }

    if (normalWhere.length) {
      for (const key in normalWhere) {
        const whereRaw = normalWhere[key];
        if (isArray(value)) {
          // 从后往前遍历，包含第一个元素 (index >= 0)
          for (let index = value.length - 1; index >= 0; index--) {
            const meta = value[index];
            status = this.compareConditionValues(whereRaw, meta);
            if (!status) {
              value.splice(index, 1);
            }
          }
          if (!getLength(value)) {
            status = false;
            break;
          }
          status = true;
          continue;
        }
        status = this.compareConditionValues(whereRaw, value);
        if (!status) {
          break;
        }
      }
    }

    if (!status) {
      if (isRightJoin(this.joinType)) {
        cursor.violatingValue = cursor.cursorValue;
      }

      /**
       * deleteScheduler判断 hasOwn('cursorValue') && cursor.cursorValue === raw.originValue
       * 如果不存在，删除属性
       */
      // cursor.cursorValue = '';
      delete cursor.cursorValue;
      const result = await this.scheduler(cursor, [], this.joinType);
      return result;
    }

    // 携带复杂条件在schduler中验证
    const result = await this.scheduler(
      cursor,
      whereToassociateATable,
      this.joinType
    );
    return result;
  }

  private compareConditionValues(meta: WhereRaw, cursorMetaData: any): boolean {
    const key = meta.k;
    if (!isObject(cursorMetaData) || !hasOwn(cursorMetaData, key)) {
      return false;
    }
    const cursorData = cursorMetaData[key];
    const { attr, originValue: value } = meta;
    // 修复：比较逻辑应该是 cursorData 与 value 比较，而不是反过来
    // 例如：WHERE age > 18 应该是 cursorData(数据库中的age) > value(18)
    switch (attr) {
      case WhereField.GREATER_THAN: // >
        return cursorData > value;
      case WhereField.GREATER_THAN_EQUAL_TO: // >=
        return cursorData >= value;
      case WhereField.LESS_THAN: // <
        return cursorData < value;
      case WhereField.LESS_THAN_EQUAL_TO: // <=
        return cursorData <= value;
      case WhereField.EQUAL: // =
        return cursorData === value;
      case WhereField.BETWEEN: // between
        if (isArray(value) && value.length === 2) {
          return cursorData >= value[0] && cursorData <= value[1];
        }
        return false;
      case WhereField.NOT_EQUAL_TO: // !=
        return cursorData !== value;
      case WhereField.LIKE: // like
        return this.processCursorDataLike(value, cursorData);
      case WhereField.IN: // in
        return this.processCursorDataIn(value, cursorData);
      default:
        return false;
    }
  }

  private processCursorDataLike(value: any, cursorData: any) {
    return String(cursorData).indexOf(String(value)) > -1;
  }

  private processCursorDataIn(value: any, cursorData: any) {
    if (!isArray(value)) return false;
    return !!(value as Array<any>).filter(item => item === cursorData).length;
  }
}
