import { JoinType, WhereField } from '@webdb/core';
import { promise } from '@webdb/shared';
import { BaseQry, joinMeta } from '.';
import { WhereManager } from './where';
import { MergeTableOptions } from './mergeTableOptions';
import TemporaryTableInfomationManagement from './TemporaryTableInfomationManagement';
import { CustomCursorValue } from '../defination/store';
import { WhereRaw } from './where/help';

export interface SelectType extends BaseQry {
  from?: string;
}

export type WhereUple = {
  [name in string]: {
    attr: WhereField;
    value: any;
  };
};

export type Where = Array<WhereUple>;

export type Join = {
  name: string;
  on?: Where;
  type: JoinType;
};

export type Having = {
  // todo...
};

export type Field = {
  name: string;
  as?: string;
};

export type GroupBy = string; // table1 | table1,table2...table<n>

export enum Order {
  DESC = 'desc',
  ASC = 'asc'
}

export type Limit = string; // '6' | '6,7'

export interface queryOptions {
  from: string;
  fields?: Field;
  join?: Array<Join>;
  where?: Where;
  having?: Having;
  groupBy?: GroupBy;
  order?: Order;
  limit?: Limit;
}

export interface SelectOption extends queryOptions {
  _tables?: Array<string>;
  tMap: Map<string, boolean>;
}

export function processSelect(
  store: IDBObjectStore,
  where: Where | undefined,
  scheduler: (...args: Array<any>) => any,
  type: JoinType = JoinType.INNER_JOIN,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement
): Promise<any> {
  if (!where || !where.length) {
    return processSelectAll(store, temporaryTableInfomationManagement);
  }
  where as Where;
  const schedulerFn = async function (
    cursor: CustomCursorValue,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ): Promise<Array<object>> {
    return scheduler && scheduler(cursor, whereRaw, type);
  };

  const cbFn = function (res: Array<any>) {
    return res;
  };

  const whereInstance = new WhereManager(
    where,
    store,
    type,
    temporaryTableInfomationManagement,
    schedulerFn
  );
  return whereInstance.execute().then(cbFn);
}

export function processSelectAll(
  store: IDBObjectStore,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement
): Promise<any> {
  return promise((res, rej) => {
    const request = store.openCursor();
    const result: Array<IDBCursorWithValue> = [];
    request.onsuccess = function () {
      const curson = request.result;
      if (curson?.value) {
        result.push(curson.value);
      } else {
        res!(result);
      }
      curson?.continue();
    };
    request.onerror = function (event) {
      rej!(event);
    };
  });
}
