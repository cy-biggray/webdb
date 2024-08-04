import { DataBase, Table } from '@webdb/core';
import { ResultType } from './enum';
import { indexedDB, isString } from '@webdb/shared';
import { checkTableExist, normalizeParm } from './help';
import { closeDB, createStore } from './defination/index';
import { resultCB } from './result';

import { errHandle } from './errHandle';
import { resultDDLType, resultDMLType, resultDQLType } from './types/result';

export let dbReq: IDBOpenDBRequest;
export let db: IDBDatabase;
export let resultCollect: resultDDLType | resultDMLType | resultDQLType;
// store
export const name = 'indexeddb';
export const acceptType = 'sql';
/**
 * @param name
 * @param version
 * @param tables
 * @returns
 */
const openDb = (name: string, version?: number, tables?: Array<Table>) => {
  return resultCB(ResultType.DDL, callBackOptions => {
    const idbOpenRequest = (dbReq = indexedDB.open(name, version));
    idbOpenRequest.onsuccess = function () {
      db = idbOpenRequest.result;
    };
    idbOpenRequest.onupgradeneeded = function (event: IDBVersionChangeEvent) {
      const { result } = event.target as any;
      db = result;
      if (tables) {
        createStore(tables);
      }
    };
    idbOpenRequest.onerror = function (event) {
      callBackOptions.error(event);
    };
    idbOpenRequest.onblocked = function (event) {
      errHandle(event);
      callBackOptions.error();
    };
    idbOpenRequest.onsuccess = function () {
      callBackOptions.data.result = db = dbReq.result;
      callBackOptions.success();
    };
  });
};

export const useSize = () => {
  return resultCB(ResultType.DDL, callBackOptions => {
    callBackOptions.data.result = [];
    callBackOptions.success();
  });
};
export const residueSize = () => {
  return resultCB(ResultType.DDL, callBackOptions => {
    callBackOptions.data.result = [];
    callBackOptions.success();
  });
};

export const delDB = (name: string) => {
  return resultCB(ResultType.DDL, callBackOptions => {
    const delResult = indexedDB.deleteDatabase(name);
    delResult.onerror = function (event) {
      callBackOptions.error(event);
    };
    delResult.onsuccess = function () {
      callBackOptions.success();
    };
  });
};

/**
 * @param qry
 * @returns
 */
export const initDB = (qry: DataBase) => {
  return resultCB(ResultType.DDL, callBackOptions => {
    // 如果当前有连接，则强制关闭
    if (isConn()) closeDB();
    if (!qry) return false;
    const { dname, tables, version } = qry;
    normalizeParm(qry);
    if (!tables) {
      openDb(dname, version).then(res =>
        callBackOptions.success(res.result.name)
      );
    }
    const tb = checkTableExist(tables);
    if (tb) {
      openDb(dname, version, tb).then(res =>
        callBackOptions.success(res.result.name)
      );
      return;
    }
    callBackOptions.success();
  });
};
export const createDB = (qry: DataBase) => {
  // todo...有问题。 见问题1
  return initDB(qry);
};

// 是否有db连接
export function isConn() {
  return !!db;
}
export function suppoerMethods(): Array<string> {
  return ['select', 'insert', 'update', 'del', 'initDB'];
}
export function isSupportMethod(methodName: string): boolean {
  if (!methodName || !isString(methodName)) return false;
  return suppoerMethods().indexOf(methodName) > -1;
}

export * from './dcl';
export * from './defination';
export { CommonConfig } from './errHandle';
export { insert, del, select, update } from './operation';

export default () => true;
