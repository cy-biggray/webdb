import { promise } from '@webdb/shared';
import { WhereManager } from './where';
import { OprationContext } from '.';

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
  qry: OprationContext
): Promise<any> {
  const updateScheduler = (curson: any) => {
    console.log('lxh---updateScheduler:::', curson);
  };
  const whereInstance = new WhereManager(qry.where, updateScheduler);
  const result = whereInstance.setCtx({ ...qry, store }).execute();
  return result;
}
