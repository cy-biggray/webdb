import { JoinType, GroupBy, Having, OrderType, Where } from '@dswda/types';

import { isString, promise } from '@dswda/shared';
import { WhereManager } from './where';
import { MergeTableOptions } from './mergeTableOptions';
import TemporaryTableInfomationManagement from './TemporaryTableInfomationManagement';
import { CustomCursorValue } from '../defination/store';
import { WhereRaw } from './where/help';

export function isHavingType(having: Having) {
  return true;
}

export function isGroupByType(groupBy: GroupBy) {
  return isString(groupBy);
}

export function isOrderType(orderType: OrderType) {
  return orderType === OrderType.DESC || orderType === OrderType.ASC;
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
