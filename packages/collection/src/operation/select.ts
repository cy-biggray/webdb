import { JoinType, GroupBy, Having, OrderType, Where } from '@dswda/types';

import { isString, promise } from '@dswda/shared';
import { WhereManager } from './where';
import TempTable from './TempTable';
import { CustomCursor, CursorRecord, CursorResult } from '../definition/store';
import { WhereRaw } from './where/help';

export function isHavingType(having: unknown): having is Having {
  return isString(having);
}

export function isGroupByType(groupBy: GroupBy) {
  return isString(groupBy);
}

export function isOrderType(orderType: unknown): orderType is OrderType {
  return orderType === OrderType.DESC || orderType === OrderType.ASC;
}

export function processSelect(
  store: IDBObjectStore,
  where: Where | undefined,
  scheduler: (
    cursor: CustomCursor,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ) => Promise<CursorResult> | CursorResult,
  type: JoinType = JoinType.INNER_JOIN,
  tempTable: TempTable
): Promise<CursorResult> {
  if (!where || !where.length) {
    return processSelectAll(store);
  }
  const schedulerFn = async function (
    cursor: CustomCursor,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ): Promise<CursorResult> {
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

export function processSelectAll(store: IDBObjectStore) {
  return promise<CursorResult>((res, rej) => {
    const request = store.openCursor();
    const result: CursorResult = [];
    request.onsuccess = function () {
      const cursor = request.result;
      const currentValue = cursor?.value as CursorRecord | undefined;
      if (currentValue && cursor) {
        result.push(currentValue);
        cursor.continue();
      } else {
        res(result);
      }
    };
    request.onerror = function (event) {
      rej(event);
    };
  });
}
