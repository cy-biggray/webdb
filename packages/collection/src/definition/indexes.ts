import { promise, PromiseReject, PromiseResolve } from '@dswda/shared';
import { IDBValidKey, IDBCursorDirection } from './store';

export function openIndex(store: IDBObjectStore, name: string): IDBIndex {
  return store.index(name);
}

export function indexCount(index: IDBIndex): IDBRequest<number> {
  return index.count();
}

export function indexGet<T = unknown>(
  this: IDBIndex,
  value: IDBValidKey
): Promise<T | undefined> {
  const cb = (res: PromiseResolve<T | undefined>, rej: PromiseReject) => {
    const indexResult = this.get(value);
    indexResult.onerror = function (event) {
      rej(event);
    };
    indexResult.onsuccess = function () {
      res(indexResult.result);
    };
  };
  return promise(cb);
}

export function indexGetAll<T = unknown>(this: IDBIndex): Promise<Array<T>> {
  const cb = (res: PromiseResolve<Array<T>>, rej: PromiseReject) => {
    const indexResult = this.getAll();
    indexResult.onerror = function (event) {
      rej(event);
    };
    indexResult.onsuccess = function () {
      res(indexResult.result);
    };
  };
  return promise(cb);
}

export function indexOpenCursor(
  this: IDBIndex,
  validateCursorData: (value: unknown) => boolean
): Promise<Array<unknown>>;

export function indexOpenCursor<T>(
  this: IDBIndex,
  validateCursorData: (value: T) => boolean
): Promise<Array<T>>;

export function indexOpenCursor(
  this: IDBIndex,
  validateCursorData: (value: unknown) => boolean,
  range: IDBValidKey | IDBKeyRange | null
): Promise<Array<unknown>>;

export function indexOpenCursor<T>(
  this: IDBIndex,
  validateCursorData: (value: T) => boolean,
  range: IDBValidKey | IDBKeyRange | null
): Promise<Array<T>>;

export function indexOpenCursor(
  this: IDBIndex,
  validateCursorData: (value: unknown) => boolean,
  range: IDBValidKey | IDBKeyRange | null,
  direction: IDBCursorDirection
): Promise<Array<unknown>>;

export function indexOpenCursor<T>(
  this: IDBIndex,
  validateCursorData: (value: T) => boolean,
  range: IDBValidKey | IDBKeyRange | null,
  direction: IDBCursorDirection
): Promise<Array<T>>;

/**
 * @param this index
 * @param range
 * @param direction
 * @returns
 */
export function indexOpenCursor(
  this: IDBIndex,
  validateCursorData: (value: unknown) => boolean,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
) {
  const cb = (res: PromiseResolve<Array<unknown>>, rej: PromiseReject) => {
    const result: Array<unknown> = [];
    const cursorResult = this.openCursor(range, direction);
    cursorResult.onerror = function (event) {
      rej(event);
    };
    cursorResult.onsuccess = function () {
      const cursor = cursorResult.result;
      if (cursor) {
        const value = cursor.value;
        if (validateCursorData(value)) {
          result.push(value);
        }
        cursor.continue();
      } else {
        res(result);
      }
    };
  };
  return promise(cb);
}
