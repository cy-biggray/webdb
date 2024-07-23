import { hasOwn, promise } from '@webdb/shared';
import { WhereManager, WhereQry } from './where';
import { Where } from './select';
import { CustomCursorValue } from '../defination/store';
import { WhereRaw } from './where/help';
import { JoinType } from '@webdb/core';

export interface DeleteType {
  from: string;
  where?: Where;
}

export function deleteAll(store: IDBObjectStore) {
  return promise((res, rej) => {
    const objectStoreRequest = store.clear();
    objectStoreRequest.onsuccess = function () {
      res!(objectStoreRequest.result);
    };
    objectStoreRequest.onerror = function (event) {
      rej!(event.target);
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
    return whereInstance.execute();
  } else {
    return deleteAll(store);
  }
}
