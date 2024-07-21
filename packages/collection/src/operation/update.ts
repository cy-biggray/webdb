import { promise, extend } from '@webdb/shared';
import { WhereManager } from './where';
import { UpdateType } from '.';

export function processUpdateLogic(
  store: IDBObjectStore,
  qry: UpdateType
): Promise<any> {
  const updateScheduler = function <T>(this: T, cursor: any) {
    return promise((res, rej) => {
      // debugger;
      const newValue = extend({}, cursor.value, qry.set);
      const request = cursor.update(newValue);
      request.onsuccess = () => res!(newValue);
      request.onerror = rej;
    });
  };
  const whereInstance = new WhereManager(qry.where, updateScheduler);
  return whereInstance.setCtx({ ...qry, store }).execute();
}
