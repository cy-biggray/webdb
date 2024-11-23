import { createTra } from './transaction';
import { IDBTransactionMode } from '../enum';
import { domStringListToArray, getStoreByCursor, promise } from '@dswda/shared';
import TemporaryTableInfomationManagement from '../operation/TemporaryTableInfomationManagement';
import { JoinType } from '@dswda/types';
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

export type CustomCursorValue = {
  tableName: string;
  cursorValue?: any;
  temporaryTableInfomationManagement?: TemporaryTableInfomationManagement;
  cursor?: IDBCursorWithValue;
  violatingValue?: any; // 不合法的数据。 rg: right join判断条件时，虽然简单查询条件不满足，但是仍然要返回当前行的合并数据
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

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Promise<Array<object>>
): Promise<any>;

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Promise<Array<object>>,
  range?: IDBValidKey | IDBKeyRange | null
): Promise<any>;

export function openCurson(
  this: IDBObjectStore | IDBIndex,
  joinType: JoinType,
  validateCursonData: (cursor: CustomCursorValue) => Promise<Array<object>>,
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
  validateCursonData: (cursor: CustomCursorValue) => Promise<Array<object>>,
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
    cursonResult.onsuccess = onSuccess;
    async function onSuccess(event: Event) {
      const cursor: IDBCursorWithValue = (event?.target as IDBRequest)?.result;
      if (cursor) {
        if (!temporaryTableInfomationManagement.size()) {
          const store = getStoreByCursor(cursor);

          customCursor.cursor = cursor;
          customCursor.tableName = (store as IDBObjectStore).name;
          temporaryTableInfomationManagement.add({
            name: (store as IDBObjectStore).name,
            fields: domStringListToArray((store as IDBObjectStore).indexNames)
          });
        }

        customCursor.temporaryTableInfomationManagement =
          temporaryTableInfomationManagement;

        if (isLeftJoin(joinType)) {
          result.push(cursor.value);
          cursor.continue();
          return;
        }

        customCursor.cursorValue = cursor.value;

        const data = await validateCursonData(customCursor);
        if (data.length) {
          result = result.concat(data);
        }
        cursor.continue();
      } else {
        customCursor.temporaryTableInfomationManagement =
          temporaryTableInfomationManagement;

        customCursor.cursorValue = result;

        if (isLeftJoin(joinType)) {
          result = await validateCursonData(customCursor);
        }

        res!(result);
      }
    }
  };
  return promise(cb);
}

export function updateCursor(
  cursor: IDBCursorWithValue,
  cursorValue: any
): Promise<typeof cursorValue> {
  return promise((res, rej) => {
    if (!(cursor instanceof IDBCursorWithValue)) {
      rej!([]);
    }
    const updateRequest = cursor.update(cursorValue);
    updateRequest.onsuccess = function () {
      res!(cursorValue);
    };
    updateRequest.onerror = function (event) {
      rej!(event);
    };
  });
}

export { openIndex } from './indexes';
