import { promise } from '@webdb/shared';
import {
  IDBValidKey,
  IDBCursorDirection,
  IDBCursorDirectionType
} from './store';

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

/**
 * 索引打开游标
 * @param this index
 * @param range
 * @param direction
 * @returns
 */
export function indexOpenCurson(
  this: IDBIndex,
  range: IDBValidKey | IDBKeyRange | null = null,
  direction: IDBCursorDirection = IDBCursorDirectionType.NEXT
) {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    const cursonResult = this.openCursor(range, direction);
    cursonResult.onerror = function (event) {
      rej!(event);
    };
    cursonResult.onsuccess = function (event) {
      console.log('lxh---indexOpenCurson::onscueess', event, cursonResult);
      res!(cursonResult.result);
    };
  };
  return promise(cb);
}
