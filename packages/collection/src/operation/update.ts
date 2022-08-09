import { promise, extend } from '@webdb/shared';
import { WhereManager } from './where';
import { OprationContext, UpdateType } from '.';

export function processUpdateAll(
  store: IDBObjectStore,
  qry?: OprationContext
): Promise<any> {
  return promise((res, rej) => {
    console.log('lxh---processUpdateAll', store, qry);
    res!();
  });
}

export function processUpdateLogic(
  store: IDBObjectStore,
  qry: UpdateType
): Promise<any> {
  const updateScheduler = function <T>(this: T, cursor: any) {
    return promise((res, rej) => {
      const request = cursor.update(extend({}, cursor.value, qry.set));
      request.onsccess = res;
      request.onerror = rej;
    });
  };
  const whereInstance = new WhereManager(qry.where, updateScheduler);
  const result = whereInstance.setCtx({ ...qry, store }).execute();
  return result;
}
