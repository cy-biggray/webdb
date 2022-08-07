import { createTra } from './transaction';
import { IDBTransactionMode } from '../enum';
import { promise } from '@webdb/shared';

export type BufferSource = ArrayBufferView | ArrayBuffer;
export type IDBValidKey = number | string | Date | BufferSource | IDBValidKey[];
export type IDBCursorDirection = 'next' | 'nextunique' | 'prev' | 'prevunique';

export enum IDBCursorDirectionType {
  NEXT = 'next',
  NEXT_TUNIQUE = 'nextunique',
  PREV = 'prev',
  PREV_UNIQUE = 'prevunique'
}

export function clearStore(store: IDBObjectStore) {
  store.clear();
}

/**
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

export function openStoreCurson(store: IDBObjectStore): Promise<any>;

export function openStoreCurson(
  store: IDBObjectStore,
  range: IDBValidKey | IDBKeyRange | null
): Promise<any>;

export function openStoreCurson(
  store: IDBObjectStore,
  range: IDBValidKey | IDBKeyRange | null,
  direction: IDBCursorDirection
): Promise<any>;

/**
 * store打开游标
 * @param store
 * @param range
 * @param direction
 * @returns
 */
export function openStoreCurson(
  store: IDBObjectStore,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
): Promise<any> | void {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    if (range) {
      console.log(range);
    }
    if (direction) {
      console.log(direction);
    }
    const cursonResult = store.openCursor(range, direction);
    cursonResult.onerror = function (event) {
      rej!(event);
    };
    cursonResult.onsuccess = function (event) {
      console.log('lxh---openStoreIndex::onscueess', event, cursonResult);
      res!(cursonResult.result);
    };
  };
  return promise(cb);
}

export { openIndex } from './indexes';
