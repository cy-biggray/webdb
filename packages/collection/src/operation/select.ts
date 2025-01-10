import { JoinType, GroupBy, Having, OrderType, Where } from '@dswda/types';

import { isString, promise } from '@dswda/shared';
import { WhereManager } from './where';
import TempTable from './TempTable';
import { CustomCursorValue } from '../defination/store';
import { WhereRaw } from './where/help';

export function isHavingType(having: Having) {
  return isString(having);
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
  tempTable: TempTable
): Promise<any> {
  if (!where || !where.length) {
    return processSelectAll(store);
  }
  where as Where;
  const schedulerFn = async function (
    cursor: CustomCursorValue,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ): Promise<Array<object>> {
    return scheduler(cursor, whereRaw, type);
  };

  const whereInstance = new WhereManager(
    where,
    store,
    type,
    tempTable,
    schedulerFn
  );
  return whereInstance.execute();
}

export function processSelectAll(store: IDBObjectStore): Promise<any> {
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
