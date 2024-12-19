import { isArray, promise } from '@dswda/shared';
import { IDBTransactionMode } from '@dswda/types';
import { errHandle } from '../errHandle';
import DataManager from '../DataManager';

/**
 * 创建事务
 * @param storeName
 * @param model 打开模式
 * @returns
 */
export function createTra(
  storeName: Array<string> | string,
  model: IDBTransactionMode = IDBTransactionMode.READONLY
): Promise<IDBTransaction> {
  return promise((res, rej) => {
    const storeList = isArray(storeName) ? storeName : [storeName];
    if (!DataManager.db) {
      return rej!('not found active database');
    }
    const transaction = DataManager.db.transaction(
      storeList as Array<string>,
      model
    );
    transaction.oncomplete = function (event) {
      // res!(event);
      console.log('transaction finish!!!!!', event);
    };
    transaction.onerror = function (event) {
      // todo... transaction报错，这儿方法居然抓不到。eg: 给一个不存在的storename
      transaction.abort();
      errHandle(event);
      rej!(event);
    };
    res!(transaction);
  });
}
