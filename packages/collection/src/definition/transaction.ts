import { isArray, promise, errHandle } from '@dswda/shared';
import { IDBTransactionMode } from '@dswda/types';
import DataManager from '../dataManager';

/**
 * 创建事务
 * @param storeName
 * @param model 打开模式
 * @returns
 */
export function createTra(
  storeName: Array<string> | string,
  model: IDBTransactionMode = IDBTransactionMode.READONLY,
  db?: IDBDatabase | null
): Promise<IDBTransaction> {
  return promise((res, rej) => {
    const storeList = isArray(storeName) ? storeName : [storeName];
    const activeDb = db || DataManager.db;
    if (!activeDb) {
      return rej('not found active database');
    }
    try {
      const transaction = activeDb.transaction(
        storeList as Array<string>,
        model
      );
      transaction.oncomplete = function () {
        // 事务完成
      };
      transaction.onerror = function (event) {
        // 注意：事务错误可能无法被捕获，例如给一个不存在的 storeName
        transaction.abort();
        errHandle('An error occurred executing a transaction', event);
        rej(event);
      };
      res(transaction);
    } catch (error) {
      rej(error);
    }
  });
}
