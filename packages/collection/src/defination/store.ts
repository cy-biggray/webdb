import { createTra } from './transaction';
import { IDBTransactionMode } from '../enum';
import { promise } from '@webdb/shared';
export function clearStore(store: IDBObjectStore) {
  store.clear();
}

/**
 * 打开一个store
 * @param name
 * @param model
 * @returns
 */
export function openStore(
  name: string,
  model: IDBTransactionMode = IDBTransactionMode.READONLY
): Promise<IDBObjectStore> {
  return promise((res, rej) => {
    if (!name) rej!();
    createTra(name, model)
      .then(transition => {
        const objectStore: IDBObjectStore = transition.objectStore(name);
        res!(objectStore);
      })
      .catch(err => {
        rej!(err);
      });
  });
}
