import { promise, PromiseReject, PromiseResolve } from '@dswda/shared';
import { IDBValidKey, IDBCursorDirection } from './store';

export function openIndex(store: IDBObjectStore, name: string) {
  return store.index(name);
}

export function indexCount(index: IDBIndex) {
  return index.count();
}

export function indexGet(this: IDBIndex, value: string) {
  const cb = (res: PromiseResolve, rej: PromiseReject) => {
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

export function indexGetAll(this: IDBIndex) {
  const cb = (res: PromiseResolve, rej: PromiseReject) => {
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
): Promise<any>;

export function indexOpenCursor(
  this: IDBIndex,
  validateCursorData: (value: unknown) => boolean,
  range: IDBValidKey | IDBKeyRange | null
): Promise<any>;

export function indexOpenCursor(
  this: IDBIndex,
  validateCursorData: (value: unknown) => boolean,
  range: IDBValidKey | IDBKeyRange | null,
  direction: IDBCursorDirection
): Promise<any>;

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
  const cb = (res: PromiseResolve, rej: PromiseReject) => {
    const result: Array<unknown> = [];
    const cursorResult = this.openCursor(range, direction);
    cursorResult.onerror = function (event) {
      rej(event);
    };
    cursorResult.onsuccess = function () {
      const cursor: any = cursorResult.result?.value;
      if (cursor) {
        if (validateCursorData(cursor)) {
          result.push(cursor);
        }
      } else {
        res(result);
      }
      res(cursorResult.result);
    };
  };
  return promise(cb);
}
