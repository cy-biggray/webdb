import { createTra } from './transaction';
import { IDBTransactionMode } from '../enum';
import { isString, promise } from '@webdb/shared';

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
      .catch(rej!);
  });
}

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  validateCursonData: (
    value: unknown,
    curson?: any
  ) => Promise<{ status: boolean; data: any }>
): Promise<any>;

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  validateCursonData: (
    value: unknown,
    curson?: any
  ) => Promise<{ status: boolean; data: any }>,
  range?: IDBValidKey | IDBKeyRange | null
): Promise<any>;

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  validateCursonData: (
    value: unknown,
    curson?: any
  ) => Promise<{ status: boolean; data: any }>,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
): Promise<any>;

/**
 * store打开游标
 * @param this
 * @param range
 * @param direction
 * @returns
 */
export function openCurson(
  this: IDBObjectStore | IDBIndex,
  validateCursonData: (
    value: unknown,
    curson?: any
  ) => Promise<{ status: boolean; data: any }>,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
): Promise<any> | void {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    const result: Array<unknown> = [];
    const cursonResult = this.openCursor(range, direction);
    cursonResult.onerror = function (event) {
      rej!(event);
    };
    cursonResult.onsuccess = function (event: any) {
      const cursor: any = event.target.result;
      if (cursor) {
        validateCursonData(cursor.value, cursor).then(res => {
          // debugger;
          if (res.status) {
            // 如果有返回值，则使用返回值。否则使用curson的原值。eg: update后，需要返回新的内容等。
            result.push(res.data || cursor.value);
          }
          cursor.continue();
        });
      } else {
        res!(result);
      }
    };
  };
  return promise(cb);
}

export function storeNameList(store: IDBObjectStore) {
  const length = store.indexNames.length;
  const arr = [];
  for (let index = 0; index < length; index++) {
    arr.push(store.indexNames[index]);
  }
  return arr;
}
export function storeExistField(store: IDBObjectStore, name: string) {
  if (!String || !isString(name)) return false;
  return store.indexNames.contains(name);
}

export { openIndex } from './indexes';
