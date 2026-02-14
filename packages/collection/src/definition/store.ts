import { createTra } from './transaction';
import {
  domStringListToArray,
  getLength,
  getStoreByCursor,
  promise,
  PromiseResolve,
  PromiseReject
} from '@dswda/shared';
import TempTable from '../operation/TempTable';
import { JoinType, IDBTransactionMode } from '@dswda/types';
import { isLeftJoin } from '../common/utils';

export type BufferSource = ArrayBufferView | ArrayBuffer;
export type IDBValidKey = number | string | Date | BufferSource | IDBValidKey[];
export type IDBCursorDirection = 'next' | 'nextunique' | 'prev' | 'prevunique';

export enum IDBCursorDirectionType {
  NEXT = 'next',
  NEXT_TUNIQUE = 'nextunique',
  PREV = 'prev',
  PREV_UNIQUE = 'prevunique'
}

export type CursorRecord = Record<string, unknown>;
export type CursorRecordList = Array<CursorRecord>;
export type CursorValue = CursorRecord | CursorRecordList;
export type CursorResult = CursorRecordList;

export type CustomCursor = {
  tableName: string;
  cursorValue?: CursorValue;
  tempTable?: TempTable;
  cursor?: IDBCursorWithValue;
  violatingValue?: CursorValue; // 不合法的数据�?rg: right join判断条件时，虽然简单查询条件不满足，但是仍然要返回当前行的合并数据
};

export type CursorValidator = (cursor: CustomCursor) => Promise<CursorResult>;

export function hasCursorValue(
  cursor: CustomCursor
): cursor is CustomCursor & { cursorValue: CursorValue } {
  return typeof cursor.cursorValue !== 'undefined';
}

export function hasViolatingValue(
  cursor: CustomCursor
): cursor is CustomCursor & { violatingValue: CursorValue } {
  return typeof cursor.violatingValue !== 'undefined';
}

export function isCursorRecord(value: CursorValue): value is CursorRecord {
  return !Array.isArray(value);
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
  model: IDBTransactionMode = IDBTransactionMode.READONLY,
  db?: IDBDatabase | null
): Promise<IDBObjectStore> {
  return promise((res, rej) => {
    if (!name) rej();
    createTra(name, model, db)
      .then(transition => {
        const objectStore: IDBObjectStore = transition.objectStore(name);
        res(objectStore);
      })
      .catch(rej);
  });
}

export function openStoreForTransaction(
  transaction: IDBTransaction,
  tableName: string
): IDBObjectStore {
  const objectStore: IDBObjectStore = transaction.objectStore(tableName);
  return objectStore;
}

export function onlyOpenStore(
  db: IDBDatabase,
  name: string,
  // eslint-disable-next-line no-undef
  options?: IDBObjectStoreParameters
) {
  return db.createObjectStore(name, options);
}

export function openCursor(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursorData: CursorValidator
): Promise<CursorResult>;

export function openCursor(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursorData: CursorValidator,
  range?: IDBValidKey | IDBKeyRange | null
): Promise<CursorResult>;

export function openCursor(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursorData: CursorValidator,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
): Promise<CursorResult>;

/**
 * store打开游标
 * @param this
 * @param range
 * @param direction
 * @returns
 */
export function openCursor(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursorData: CursorValidator,
  range?: IDBValidKey | IDBKeyRange | null,
  direction?: IDBCursorDirection
): Promise<CursorResult> {
  const cb = (res: PromiseResolve<CursorResult>, rej: PromiseReject) => {
    let result: CursorResult = [];
    const cursorResult: IDBRequest<IDBCursorWithValue | null> = this.openCursor(
      range,
      direction
    );

    const tempTable = new TempTable();
    const customCursor: CustomCursor = {
      tableName: ''
    };

    cursorResult.onerror = function (event) {
      // #endregion
      rej(event);
    };
    cursorResult.onsuccess = async function onSuccess(event: Event) {
      try {
        const cursor: IDBCursorWithValue = (event?.target as IDBRequest)
          ?.result;
        // #endregion
        if (!cursor) {
          customCursor.tempTable = tempTable;

          // left join 结束时这里仍然保存的是逐行累积的原始记录数组，可安全回收到 cursorValue�?
          customCursor.cursorValue = result as CursorRecordList;

          if (isLeftJoin(joinType)) {
            result = await validateCursorData(customCursor);
          }

          res(result);
          return;
        }
        if (!tempTable.size()) {
          const store = getStoreByCursor(cursor);

          customCursor.cursor = cursor;
          if (store) {
            customCursor.tableName = store.name;
            tempTable.add({
              name: store.name,
              fields: domStringListToArray(store.indexNames)
            });
          }
        }

        customCursor.tempTable = tempTable;

        if (isLeftJoin(joinType)) {
          result.push(cursor.value as CursorRecord);
          cursor.continue();
          return;
        }

        customCursor.cursorValue = cursor.value as CursorRecord;

        // #endregion
        const data = await validateCursorData(customCursor);
        if (getLength(data)) {
          result = result.concat(data);
        }
        cursor.continue();
      } catch (error) {
        // #endregion
        rej(error);
      }
    };
  };
  return promise(cb);
}

export function updateCursor(
  cursor: IDBCursorWithValue,
  cursorValue: CursorRecord
): Promise<typeof cursorValue> {
  return promise((res, rej) => {
    if (!(cursor instanceof IDBCursorWithValue)) {
      rej([]);
    }
    const updateRequest = cursor.update(cursorValue);
    updateRequest.onsuccess = function () {
      res(cursorValue);
    };
    updateRequest.onerror = function (event) {
      rej(event);
    };
  });
}

export { openIndex } from './indexes';
