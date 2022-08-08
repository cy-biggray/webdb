import { promise } from '@webdb/shared';
import { IDBValidKey, IDBCursorDirection } from './store';

export function openIndex(store: IDBObjectStore, name: string) {
  return store.index(name);
}

export function indexCount(index: IDBIndex) {
  return index.count();
}

export function indexGet(this: IDBIndex, value: string) {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    const indexResult = this.get(value);
    indexResult.onerror = function (event) {
      rej!(event);
    };
    indexResult.onsuccess = function () {
      res!(indexResult.result);
    };
  };
  return promise(cb);
}

export function indexGetAll(this: IDBIndex) {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    const indexResult = this.getAll();
    indexResult.onerror = function (event) {
      rej!(event);
    };
    indexResult.onsuccess = function () {
      res!(indexResult.result);
    };
  };
  return promise(cb);
}

export function indexOpenCurson(
  this: IDBIndex,
  validateCursonData: (value: unknown) => boolean
): Promise<any>;

export function indexOpenCurson(
  this: IDBIndex,
  validateCursonData: (value: unknown) => boolean,
  range: IDBValidKey | IDBKeyRange | null
): Promise<any>;

export function indexOpenCurson(
  this: IDBIndex,
  validateCursonData: (value: unknown) => boolean,
  range: IDBValidKey | IDBKeyRange | null,
  direction: IDBCursorDirection
): Promise<any>;

/**
 * @param this index
 * @param range
 * @param direction
 * @returns
 */
export function indexOpenCurson(
  this: IDBIndex,
  validateCursonData: (value: unknown) => boolean,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
) {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    const result: Array<unknown> = [];
    const cursonResult = this.openCursor(range, direction);
    cursonResult.onerror = function (event) {
      rej!(event);
    };
    cursonResult.onsuccess = function () {
      const curson: any = cursonResult.result?.value;
      if (curson) {
        if (validateCursonData(curson)) {
          result.push(curson);
        }
      } else {
        res!(result);
      }
      res!(cursonResult.result);
    };
  };
  return promise(cb);
}
