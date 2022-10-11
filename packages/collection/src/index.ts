import { DataBase, Table } from '@webdb/core';
import { QRYType, ResultType } from './enum';
import { indexedDB, isString } from '@webdb/shared';
import { validateTableExist, normalizeParm } from './help';
import { closeDB, createStore } from './defination/index';
import {
  resultCB,
  resultDDLType,
  resultDMLType,
  resultDQLType
} from './result';

import { errHandle } from './errHandle';
import { initDb } from '@webdb/webdb';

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
  return resultCB(ResultType.DDL, data => {
    resultCollect = data!;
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
      resultCollect.error(event);
    };
    idbOpenRequest.onblocked = function (event) {
      errHandle(event);
      resultCollect.error();
    };
    idbOpenRequest.onsuccess = function () {
      resultCollect.data.result = db = dbReq.result;
      resultCollect.success();
    };
  });
};

export const useSize = () => {
  return resultCB(ResultType.DDL, data => {
    resultCollect = data!;
    resultCollect.data.result = [{ a: 1 }];
    resultCollect.success();
  });
};
export const residueSize = () => {
  return resultCB(ResultType.DDL, data => {
    resultCollect = data!;
    resultCollect.data.result = [{ aa: 1, ab: 22 }];
    resultCollect.success();
  });
};

export const delDB = (name: string) => {
  return resultCB(ResultType.DDL, data => {
    resultCollect = data!;
    const delResult = indexedDB.deleteDatabase(name);
    delResult.onerror = function (event) {
      resultCollect.error(event);
    };
    delResult.onsuccess = function () {
      resultCollect.success();
    };
  });
};
export const createDB = (qry: DataBase) => {
  // todo...有问题。 见问题1
  return initDb(qry);
};

/**
 * @param qry
 * @returns
 */
export const initDB = (qry: DataBase) => {
  return resultCB(ResultType.DDL, data => {
    // 如果当前有连接，则强制关闭
    if (isConn()) closeDB();
    if (!qry) return false;
    const { dname, tables, version } = qry;
    normalizeParm(qry);
    if (!tables) openDb(dname, version);
    const tb = validateTableExist(tables);
    if (tb) openDb(dname, version, tb);
    resultCollect = data!;
    resultCollect.success();
  });
};

export const qry = (qry: object) => {
  const { type } = qry as { type: string };
  switch (type) {
    case QRYType.INSERT:
      // insert(qry);
      break;
    case QRYType.DELETE:
      // delete是保留关键字
      // del(qry);
      break;
    case QRYType.UPDATE:
      // update(qry);
      break;
    case QRYType.SELECT:
      // select(qry);
      break;
    case QRYType.INIT_DB:
  }
};

// 是否有db连接
export function isConn() {
  return !!db;
}
export function suppoerMethods(): Array<string> {
  return ['get', 'select', 'insert', 'update', 'delete', 'initDB'];
}
export function isSupportMethod(methodName: string): boolean {
  if (!methodName || !isString(methodName)) return false;
  return suppoerMethods().indexOf(methodName) > -1;
}

export * from './dcl';
export * from './defination';
export { registerErrhandle, registerWarnhandle } from './errHandle';
export { insert, del, select, update, get } from './operation';
