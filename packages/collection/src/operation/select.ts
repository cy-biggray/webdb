import { promise } from '@webdb/shared';
import { BaseQry, OprationContext } from '.';
import { WhereManager } from './where';

export interface SelectType extends BaseQry {
  from?: string;
}

export function processSelect(store: IDBObjectStore, qry: OprationContext) {
  const selectScheduler = (cursor: any) => {
    console.log('lxh---selectScheduler:::', cursor, cursor.update);
  };
  const whereInstance = new WhereManager(qry.where, selectScheduler);
  const result = whereInstance.setCtx({ ...qry, store }).execute();
  return result;
}

export function processSelectAll(store: IDBObjectStore): Promise<void> {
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
