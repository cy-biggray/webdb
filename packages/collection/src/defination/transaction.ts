import { isArray, promise } from '@webdb/shared';
import { IDBTransactionMode } from '../enum';
import { db } from '..';
import { errHandle } from '../errHandle';

/**
 * 创建事务
 * @param storeName
 * @param model 打开模式
 * @returns
 */
export function createTra(
  storeName: Array<string> | string,
  model: IDBTransactionMode = IDBTransactionMode.READONLY
) {
  return promise((res, rej) => {
    const storeList = isArray(storeName) ? storeName : [storeName];
    const transaction = db.transaction(storeList as Array<string>, model);
    transaction.oncomplete = function (event) {
      res!(event);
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
