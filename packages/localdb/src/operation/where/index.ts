import {
  getLength,
  hasOwn,
  isArray,
  isObject,
  promise,
  promiseAll
} from '@dswda/shared';

import { WhereRaw, WhereUpleToRaw } from './help';
import { WhereField, WhereUple, Where, JoinType } from '@dswda/types';
import TempTable from '../TempTable';
import { isRightJoin } from '../../common/utils';
import { CursorCallBackValue } from '../../core/DatabaseFactory';
import Core from '../../core';

export type CursorRecord = CursorCallBackValue['result'];
export type CursorRecordList = Array<CursorRecord>;
export type CursorValue = CursorRecord | CursorRecordList;
export type CursorResult = CursorRecordList;

export type CustomCursor = {
  tableName: string;
  cursorValue?: CursorValue;
  tempTable?: TempTable;
  cursor?: CursorCallBackValue;
  violatingValue?: CursorValue; // 不合法的数据。 eg: right join判断条件，虽然简单条件不满足，但是仍然要返回当前行的合并数据，由schduler函数再次筛选
};

export function hasCursorValue(
  cursor: CustomCursor
): cursor is CustomCursor & { cursorValue: CursorValue } {
  return typeof cursor.cursorValue !== 'undefined';
}

export function hasViolatingValue(
  cursor: CustomCursor
): cursor is CustomCursor & { violatingValue: CursorValue } {
  return typeof cursor.violatingValue !== 'undefined';
}

export function isCursorRecord(value: CursorValue): value is CursorRecord {
  return !Array.isArray(value);
}

export class WhereManager {
  scheduler: (
    cursor: CustomCursor,
    whereRaw: Array<WhereRaw>,
    JoinType: JoinType
  ) => Promise<CursorResult> = async () => [];

  constructor(
    public whereList: Where,
    public core: Core,
    public tableName: string,
    public joinType: JoinType = JoinType.INNER_JOIN,
    public tempTable: TempTable | undefined,
    scheduler: (
      cursor: CustomCursor,
      whereRaw: Array<WhereRaw>,
      joinType: JoinType
    ) => Promise<CursorResult>
  ) {
    this.scheduler = scheduler.bind(this);
  }

  execute() {
    return this.executeWhereListLogic(this.whereList);
  }

  executeWhereListLogic(whereList: Where): Promise<CursorResult> {
    const promises: Array<Promise<CursorResult>> = [];

    const mergeTableData = (tableData: Array<CursorResult>): CursorResult => {
      if (!tableData || !tableData.length) {
        return [];
      }
      if (tableData.length === 1) {
        // 没有where or
        return tableData[0];
      }
      const data: CursorResult = tableData.reduce(
        (pre: CursorResult, current: CursorResult) => pre.concat(current),
        []
      );
      return data;
    };

    for (let index = 0; index < whereList.length; index++) {
      const where = whereList[index];
      promises.push(this.handleWhereLogic(where));
    }

    return promiseAll(promises).then(mergeTableData);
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
    return promise<CursorResult>((res, rej) => {
      const whereRawList = WhereUpleToRaw(where, this.tableName);
      whereRawList.map(whereRaw => this.checkTheOrderOfTheTable(whereRaw));
      // const simpleRaw: WhereRaw | undefined = this.findSimpleRaw(whereRawList);
      const validateCursorData = async (cursor: CustomCursor) => {
        const result = await this.validateCursorData(whereRawList, cursor);
        return result;
      };
      this.core
        .openCursor(this.tableName, this.joinType, validateCursorData)
        .then(res)
        .catch(rej);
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
  ): Promise<CursorResult> {
    let status = true;
    if (!hasCursorValue(cursor)) {
      const result = await this.scheduler(cursor, [], this.joinType);
      return result;
    }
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
        if (Array.isArray(value)) {
          // 修复：index >= 0 确保处理第一个元素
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
        if (!isCursorRecord(value)) {
          status = false;
          break;
        }
        status = this.compareConditionValues(whereRaw, value);
        if (!status) {
          break;
        }
      }
    }

    if (!status) {
      const nextCursor: CustomCursor = { ...cursor };
      if (isRightJoin(this.joinType)) {
        nextCursor.violatingValue = cursor.cursorValue;
      }

      /**
       * deleteScheduler判断 hasOwn('cursorValue') && cursor.cursorValue === raw.originValue
       * 如果不存在，删除属性
       */
      // cursor.cursorValue = '';
      delete nextCursor.cursorValue;
      const result = await this.scheduler(nextCursor, [], this.joinType);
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

  private compareConditionValues(
    meta: WhereRaw,
    cursorMetaData: CursorRecord
  ): boolean {
    const key = meta.k;
    if (!isObject(cursorMetaData) || !hasOwn(cursorMetaData, key)) {
      return false;
    }
    const cursorData = cursorMetaData[key];
    const { attr, originValue: value } = meta;
    const leftComparable = toComparableValue(cursorData);
    // 修复：比较方向应该是 cursorData 与 value 比较
    switch (attr) {
      case WhereField.GREATER_THAN: // >
        return compareComparable(leftComparable, value, (left, right) => {
          return left > right;
        });
      case WhereField.GREATER_THAN_EQUAL_TO: // >=
        return compareComparable(leftComparable, value, (left, right) => {
          return left >= right;
        });
      case WhereField.LESS_THAN: // <
        return compareComparable(leftComparable, value, (left, right) => {
          return left < right;
        });
      case WhereField.LESS_THAN_EQUAL_TO: // <=
        return compareComparable(leftComparable, value, (left, right) => {
          return left <= right;
        });
      case WhereField.EQUAL: // =
        return cursorData === value;
      case WhereField.BETWEEN: // between
        if (isArray(value) && value.length === 2) {
          const [start, end] = value;
          return (
            compareComparable(leftComparable, start, (left, right) => {
              return left >= right;
            }) &&
            compareComparable(leftComparable, end, (left, right) => {
              return left <= right;
            })
          );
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

  private processCursorDataLike(value: unknown, cursorData: unknown) {
    return String(cursorData).indexOf(String(value)) > -1;
  }

  private processCursorDataIn(value: unknown, cursorData: unknown) {
    if (!Array.isArray(value)) return false;
    return !!(value as Array<unknown>).filter(item => item === cursorData)
      .length;
  }
}

function toComparableValue(value: unknown): string | number | undefined {
  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }
  if (value instanceof Date) {
    return value.getTime();
  }
  return undefined;
}

function compareComparable(
  left: string | number | undefined,
  right: unknown,
  compare: (left: string | number, right: string | number) => boolean
) {
  const rightComparable = toComparableValue(right);
  if (typeof left === 'undefined' || typeof rightComparable === 'undefined') {
    return false;
  }
  return compare(left, rightComparable);
}
