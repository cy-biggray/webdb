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
export function processDeleteLogic(qry?: DeleteType) {
  const deleteScheduler = (curson: any) => {
    console.log('lxh---deleteScheduler:::', curson);
  };
  // const where = createWhereManager(qry?.where as WhereQry, deleteScheduler);
  const whereInstance = new WhereManager(
    qry?.where as WhereQry,
    deleteScheduler
  );
  whereInstance.setCtx(qry).execute();
}
