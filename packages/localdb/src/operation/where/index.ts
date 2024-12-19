import {
  getLength,
  isArray,
  isObject,
  promise,
  sortBy,
  hasOwn
} from '@dswda/shared';

import { WhereRaw, WhereUpleToRaw } from './help';
import { WhereField, WhereUple, Where, JoinType } from '@dswda/types';
import TemporaryTableManage from '../TemporaryTableManage';
import { isRightType } from '../../common/utils';
import { CursorCallBackValue } from '../../core/DatabaseFactory';
import { PromiseSettledResult } from '@dswda/collection';
import Core from '../../core';

export type CustomCursorValue = {
  tableName: string;
  cursorValue?: any;
  temporaryTableManage?: TemporaryTableManage;
  cursor?: CursorCallBackValue;
  violatingValue?: any; // 不合法的数据。 eg: right join判断条件，虽然简单条件不满足，但是仍然要返回当前行的合并数据，由schduler函数再次筛选
};

export class WhereManager {
  scheduler: (
    cursor: CustomCursorValue,
    whereRaw: Array<WhereRaw>,
    JoinType: JoinType
  ) => Promise<Array<object>> = async (...args: any[]) => [];

  constructor(
    public whereList: Where,
    public core: Core,
    public tableName: string,
    public joinType: JoinType = JoinType.INNER_JOIN,
    public temporaryTableManage: TemporaryTableManage | undefined,
    scheduler: (
      cursor: CustomCursorValue,
      whereRaw: Array<WhereRaw>,
      joinType: JoinType
    ) => Promise<Array<object>>
  ) {
    this.scheduler = scheduler.bind(this);
  }

  execute() {
    return this.executeWhereListLogic(this.whereList);
  }

  executeWhereListLogic(whereList: Where) {
    const promiseList: Array<any> = [];

    const mergeTableData = (
      tableData: Array<PromiseSettledResult<Array<object>>>
    ): Array<any> => {
      if (!tableData || !tableData.length) {
        return [];
      }
      const data = tableData!.reduce((pre, current) => {
        if (!hasOwn(pre, 'value') || !hasOwn(current, 'value')) return current;
        'value' in current &&
          'value' in pre &&
          (current.value = [...(pre.value || []), ...(current.value || [])]);
        return current;
      });
      return [data] as Array<PromiseSettledResult<any>>;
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
      whereRaw.kStore === this.tableName &&
      whereRaw.vStore === this.tableName
    ) {
      return whereRaw;
    }
    if (!whereRaw.kStore && !whereRaw.vStore) {
      return whereRaw;
    }
    if (
      whereRaw.vStore === this.tableName ||
      whereRaw.kStore !== this.tableName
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

  handleWhereLogic(where: WhereUple) {
    return promise((res, rej) => {
      const whereRawList = WhereUpleToRaw(where, this.tableName);
      whereRawList.map(whereRaw => this.checkTheOrderOfTheTable(whereRaw));
      // const simpleRaw: WhereRaw | undefined = this.findSimpleRaw(whereRawList);
      const validateCursonData = async (cursor: CustomCursorValue) => {
        const result = await this.validateCursonData(whereRawList, cursor);
        return result;
      };
      this.core
        .openCursor(this.tableName, this.joinType, validateCursonData)
        .then(res)
        .catch(rej);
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

  handleSelectLimit(limit: Array<number>, result: Array<any>) {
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

    // const whereField = [];
    const normalWhere: Array<WhereRaw> = [];
    const whereToassociateATable: Array<WhereRaw> = [];

    for (let index = 0; index < whereRawList.length; index++) {
      const whereRaw = whereRawList[index];
      if (whereRaw.vStore) {
        // whereField.push(whereRaw.v);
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

      /**
       * deleteScheduler判断 hasOwn('cursorValue') && cursor.cursorValue === raw.originValue
       * 如果不存在，删除属性
       */
      // cursor.cursorValue = '';
      delete cursor.cursorValue;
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
