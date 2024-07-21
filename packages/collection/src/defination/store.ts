import { createTra } from './transaction';
import { IDBTransactionMode } from '../enum';
import {
  domStringListToArray,
  getStoreByCursor,
  isString,
  promise
} from '@webdb/shared';
import TemporaryTableInfomationManagement from '../operation/TemporaryTableInfomationManagement';
import { JoinType } from '@webdb/core';

export type BufferSource = ArrayBufferView | ArrayBuffer;
export type IDBValidKey = number | string | Date | BufferSource | IDBValidKey[];
export type IDBCursorDirection = 'next' | 'nextunique' | 'prev' | 'prevunique';

export enum IDBCursorDirectionType {
  NEXT = 'next',
  NEXT_TUNIQUE = 'nextunique',
  PREV = 'prev',
  PREV_UNIQUE = 'prevunique'
}

export type CustomCursorValue = {
  tableName: string;
  cursorValue?: any;
  temporaryTableInfomationManagement?: TemporaryTableInfomationManagement;
};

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
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Array<object>
): Promise<any>;

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Array<object>,
  range?: IDBValidKey | IDBKeyRange | null
): Promise<any>;

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Array<object>,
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
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Array<object>,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
): Promise<any> | void {
  const cb = (res?: (value?: any) => void, rej?: (reason?: any) => void) => {
    let result: Array<any> = [];
    const cursonResult = this.openCursor(range, direction);

    const temporaryTableInfomationManagement =
      new TemporaryTableInfomationManagement();
    const customCursor: CustomCursorValue = {
      tableName: ''
    };

    cursonResult.onerror = function (event) {
      rej!(event);
    };
    cursonResult.onsuccess = function (event: any) {
      const cursor: IDBCursorWithValue = event.target.result;
      if (cursor) {
        if (!temporaryTableInfomationManagement.size()) {
          const store = getStoreByCursor(cursor);
          customCursor.tableName = (store as IDBObjectStore).name;
          temporaryTableInfomationManagement.add({
            name: (store as IDBObjectStore).name,
            fields: domStringListToArray((store as IDBObjectStore).indexNames)
          });
        }

        customCursor.temporaryTableInfomationManagement =
          temporaryTableInfomationManagement;

        if (
          joinType === JoinType.LEFT_JOIN ||
          joinType === JoinType.LEFT_OUT_JOIN
        ) {
          result.push(cursor.value);
          cursor.continue();
          return;
        }

        customCursor.cursorValue = cursor.value;

        const data = validateCursonData(customCursor);
        if (data.length) {
          result = result.concat(data);
        }
        cursor.continue();
      } else {
        customCursor.temporaryTableInfomationManagement =
          temporaryTableInfomationManagement;

        customCursor.cursorValue = result;

        if (
          joinType === JoinType.LEFT_JOIN ||
          joinType === JoinType.LEFT_OUT_JOIN
        ) {
          result = validateCursonData(customCursor);
        }

        res!(result);
      }
    };
  };
  return promise(cb);
}

export { openIndex } from './indexes';
