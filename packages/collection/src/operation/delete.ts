import { hasOwn, promise, promiseResolve } from '@dswda/shared';
import { WhereManager } from './where';
import { JoinType, DeleteType } from '@dswda/types';
import { CustomCursor, CursorResult } from '../definition/store';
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
export async function processDeleteLogic(
  store: IDBObjectStore,
  option?: DeleteType
) {
  const deleteScheduler = async function (
    cursor: CustomCursor,
    whereRawList: WhereRaw[]
  ): Promise<CursorResult> {
    const innerCursor = cursor.cursor;
    if (!(innerCursor instanceof IDBCursorWithValue)) {
      return [];
    }
    if (!whereRawList.length) {
      hasOwn(cursor, 'cursorValue') && innerCursor.delete();
      return [];
    }
    // 检查是否满足 WHERE 条件
    for (const raw of whereRawList) {
      if (
        hasOwn(cursor, 'cursorValue') &&
        cursor.cursorValue === raw.originValue
      ) {
        innerCursor.delete();
        break;
      }
    }
    return [];
  };
  if (option?.where) {
    const whereInstance = new WhereManager(
      option.where,
      store,
      JoinType.INNER_JOIN,
      undefined,
      deleteScheduler
    );
    await whereInstance.execute();
    return true;
  } else {
    return deleteAll(store);
  }
}
