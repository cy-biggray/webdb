import { promise } from '@webdb/shared';
import { WhereManager, WhereQry } from './where';
import { BaseQry } from '.';

export interface DeleteType extends BaseQry {
  from?: string;
  where?: WhereQry;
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
export function processDeleteLogic(store: IDBObjectStore, qry?: DeleteType) {
  const deleteScheduler = function <T>(this: T, cursor: any) {
    return promise((res, rej) => {
      const request = cursor.delete();
      request.onsuccess = () => res!();
      request.onerror = rej;
    });
  };
  if (qry?.where) {
    const whereInstance = new WhereManager(
      qry?.where as WhereQry,
      deleteScheduler
    );
    return whereInstance.setCtx({ ...qry, store }).execute();
  } else {
    return deleteAll(store);
  }
}
