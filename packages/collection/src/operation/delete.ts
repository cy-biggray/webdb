import { hasOwn, promise, promiseResolve } from '@dswda/shared';
import { WhereManager } from './where';
import { JoinType, DeleteType } from '@dswda/types';
import { CustomCursorValue } from '../defination/store';
import { WhereRaw } from './where/help';

export function deleteAll(store: IDBObjectStore) {
  return promise<boolean>((res, rej) => {
    const objectStoreRequest = store.clear();
    objectStoreRequest.onsuccess = function () {
      res(true);
    };
    objectStoreRequest.onerror = function (event) {
      rej(event.target);
    };
  });
}
export function processDeleteLogic(store: IDBObjectStore, option?: DeleteType) {
  const deleteScheduler = async function (
    cursor: CustomCursorValue,
    WhereRaw: WhereRaw[]
  ): Promise<Array<object>> {
    const innerCursor = cursor.cursor;
    if (!(innerCursor instanceof IDBCursorWithValue)) {
      return [];
    }
    if (!WhereRaw.length) {
      hasOwn(cursor, 'cursorValue') && innerCursor.delete();
      return [];
    }
    WhereRaw.forEach(raw => {
      if (
        hasOwn(raw, 'cursorValue') &&
        cursor.cursorValue === raw.originValue
      ) {
        innerCursor.delete();
      }
    });
    return [];
  };
  if (option?.where) {
    const whereInstance = new WhereManager(
      option?.where,
      store,
      JoinType.INNER_JOIN,
      undefined,
      deleteScheduler
    );
    whereInstance.execute();
    return promiseResolve(true);
  } else {
    return deleteAll(store);
  }
}
