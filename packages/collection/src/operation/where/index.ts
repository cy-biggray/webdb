import {
  getLength,
  isArray,
  isObject,
  promise,
  isFunction,
  sortBy,
  hasOwn
} from '@webdb/shared';
import {
  CustomCursorValue,
  IDBCursorDirection,
  IDBCursorDirectionType,
  openCurson,
  openIndex
} from '../../defination/store';
import { WhereRaw, WhereUpleToRaw } from './help';
import { WhereField } from './enum';
import { createRange } from '../../defination/range';
import { PromiseSettledResult } from '..';
import { Where, WhereUple } from '../select';
import { JoinType } from '@webdb/core';
import TemporaryTableInfomationManagement from '../TemporaryTableInfomationManagement';
import { isRightType } from '../../common/utils';

export type WhereQryValueObj = {
  attr: string;
  value: any;
  type?: 'and' | 'or'; // 预留字段
  in?: Array<any> | object; // 预留字段   eg: where a = 1 and b in (select * from table)
};

export type WhereQryObj = {
  [key: string]: WhereQryObj | string | WhereQryValueObj;
};
export type WhereQryArray = Array<WhereQryObj>;
export type WhereQry = WhereQryObj | WhereQryArray | string;

export type WhereMeta = {
  attr: WhereField;
  value: any;
};

export type WhereContext = {
  whereList: Where;
  store: IDBObjectStore;
};

export class WhereManager {
  scheduler: (
    cursor: CustomCursorValue,
    whereRaw: Array<WhereRaw>,
    JoinType: JoinType
  ) => Promise<Array<object>> = async (...args: any[]) => [];

  constructor(
    public whereList: Where,
    public store: IDBObjectStore,
    public joinType: JoinType = JoinType.INNER_JOIN,
    public temporaryTableInfomationManagement:
      | TemporaryTableInfomationManagement
      | undefined,
    scheduler?: (
      cursor: CustomCursorValue,
      whereRaw: Array<WhereRaw>,
      joinType: JoinType
    ) => Promise<Array<object>>
  ) {
    scheduler &&
      isFunction(scheduler) &&
      (this.scheduler = scheduler.bind(this));
  }

  execute() {
    return this.executeWhereListLogic(this.whereList);
  }

  executeWhereListLogic(whereList: Where) {
    const promiseList: Array<any> = [];

    const mergeTableData = (
      tableData: Array<PromiseSettledResult<Array<object>>>
    ): Array<any> => {
      // 合并数据
      if (tableData && isArray(tableData) && getLength(tableData)) {
        // return tableData;
        const data = tableData!.reduce((pre, current) => {
          if (!hasOwn(pre, 'value') || !hasOwn(current, 'value'))
            return current;
          'value' in current &&
            'value' in pre &&
            (current.value = [...(pre.value || []), ...(current.value || [])]);
          return current;
        });
        return [data] as Array<PromiseSettledResult<any>>;
      } else {
        return [];
      }
    };

    for (let index = 0; index < whereList.length; index++) {
      const where = whereList[index];
      promiseList.push(this.handleWhereLogic(where));
    }

    return Promise.allSettled<any>(promiseList).then(mergeTableData);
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
    return promise((res, rej) => {
      let range: IDBKeyRange | null = null;

      const whereRawList = WhereUpleToRaw(where, this.store.name);
      whereRawList.map(whereRaw => this.checkTheOrderOfTheTable(whereRaw));
      const simpleRaw: WhereRaw | undefined = this.findSimpleRaw(whereRawList);

      const validateCursonData = async (cursor: CustomCursorValue) => {
        const result = await this.validateCursonData(whereRawList, cursor);
        return result;
      };
      if (
        simpleRaw &&
        simpleRaw.k &&
        simpleRaw.originValue &&
        this.temporaryTableInfomationManagement &&
        this.temporaryTableInfomationManagement!.tableSize() < 2
      ) {
        range = createRange({
          attr: simpleRaw.attr,
          value: simpleRaw.originValue
        });
        if (!range || simpleRaw.vStore) {
          // 如果fist的attr为特殊操作符，则无法创建range，那么就要再加进来,在validateCursonData中继续判断
          whereRawList.unshift(simpleRaw);
          range = null;
        }
        openCurson
          .call(
            openIndex(this.store, simpleRaw.v),
            this.joinType,
            validateCursonData,
            range,
            direction
          )
          .then(this.handleCursorResult.bind(this))
          .then(res)
          .catch(rej);
      } else {
        simpleRaw && whereRawList.unshift(simpleRaw);
        openCurson
          .call(this.store, this.joinType, validateCursonData, null, direction)
          .then(this.handleCursorResult.bind(this))
          .then(res)
          .catch(rej);
      }
    });
  }

  /**
   * 处理游标结果集
   * 1. select的field 暂时在这儿处理
   * 2. 一些工具函数，比如: select count(age)
   * 3. 后期持续对外放的一些方法; eg: toArray(),等等...
   * 4. limit 暂时放这儿处理
   *  ...
   * @param cursorData
   * @returns
   */
  handleCursorResult(cursorData: Array<object>) {
    const result = cursorData;
    return result;
  }

  handleSelectLimit(limit: number | Array<number>, result: Array<any>) {
    return result.slice(limit[0], limit[1]);
  }

  handleSelectOrderBy(
    orderBy: { sort: string; value: string },
    result: Array<any>
  ) {
    return sortBy(result, orderBy.value, orderBy.sort || 'asc');
  }

  /**
   * 验证打开游标内的数据，
   * 1. 验证上层传递过来的scheduler
   * 2. 验证and的where条件
   * @param value
   */
  private async validateCursonData(
    whereRawList: Array<WhereRaw>,
    cursor: CustomCursorValue
  ): Promise<Array<object>> {
    let status = true;
    const value = cursor.cursorValue;

    if (!getLength(whereRawList)) {
      const result = await this.scheduler(cursor, [], this.joinType);
      return result;
    }

    const whereField = [];
    const normalWhere = [];
    const whereToassociateATable = [];

    for (let index = 0; index < whereRawList.length; index++) {
      const whereRaw = whereRawList[index];
      if (whereRaw.vStore) {
        whereField.push(whereRaw.v);
        whereToassociateATable.push(whereRaw);
      } else {
        normalWhere.push(whereRaw);
      }
    }

    if (normalWhere.length) {
      for (const key in normalWhere) {
        const whereRaw = normalWhere[key];
        if (isArray(value)) {
          for (let index = value.length - 1; index > 0; index--) {
            const meta = value[index];
            status = this.compareConditionValues(whereRaw, meta);
            if (!status) {
              // break;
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
      if (isRightType(this.joinType)) {
        cursor.violatingValue = cursor.cursorValue;
      }
      cursor.cursorValue = '';
      const result = await this.scheduler(cursor, [], this.joinType);
      return result;
    }

    const result = await this.scheduler(
      cursor,
      whereToassociateATable,
      this.joinType
    );
    return result;
  }

  private compareConditionValues(meta: WhereRaw, cursorMetaData: any): boolean {
    const key = meta.k;
    if (!isObject(cursorMetaData) || !cursorMetaData[key]) {
      return false;
    }
    const cursorData = cursorMetaData[key];
    const { attr, originValue: value } = meta;
    switch (attr) {
      case WhereField.GREATER_THAN: // >
        return value > cursorData;
      case WhereField.GREATER_THAN_EQUAL_TO: // >=
        return value >= cursorData;
      case WhereField.LESS_THAN: // <
        return value < cursorData;
      case WhereField.LESS_THAN_EQUAL_TO: // <=
        return value <= cursorData;
      case WhereField.EQUAL: // =
        return value === cursorData;
      case WhereField.BETWEEN: // between
        break;
      case WhereField.NOT_EQUAL_TO: // !=
        return value !== cursorData;
      case WhereField.LIKE: // like
        return this.processCursorDataLike(value, cursorData);
      case WhereField.IN: // in
        return this.processCursorDataIn(value, cursorData);
      default:
        return false;
    }
    return false;
  }

  private processCursorDataLike(value: any, cursorData: any) {
    return String(cursorData).indexOf(String(value)) > -1;
  }

  private processCursorDataIn(value: any, cursorData: any) {
    if (!isArray(value)) return false;
    return !!(value as Array<any>).filter(item => item === cursorData).length;
  }
}
