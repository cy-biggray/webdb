import { select } from './dql/index';
import { update, insert, del } from './dml/index';
import { OperationType, DataBase, Table } from '@webdb/core';
import { QRYType, ResultType } from './enum';
import { indexedDB, promise } from '@webdb/shared';
import { validTableExist, normalizeParm } from './help';
import { closeDB, createStore } from './defination/index';
import {
  resultCB,
  resultDDLType,
  resultDMLType,
  resultDQLType,
  resultFactory
} from './result';

import { errHandle } from './errHandle';

export let dbReq: IDBOpenDBRequest;
export let db: IDBDatabase;
export let result: resultDDLType | resultDMLType | resultDQLType;

/**
 * @param name
 * @param version
 * @param tables
 * @returns
 */
const openDb = (name: string, version?: number, tables?: Array<Table>) => {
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
    result.error(event);
  };
  idbOpenRequest.onblocked = function (event) {
    errHandle(event);
    result.error();
  };
  idbOpenRequest.onsuccess = function () {
    result.data.result = db;
    result.success();
  };
  return result.promise;
};

export const useSize = (data: any) => {
  result = resultFactory(ResultType.DQL);
  result.data.result = [{ a: 1 }];
  console.log('lxh---usesize::', data, result);
  return result.promise;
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
    const tb = validTableExist(tables);
    if (tb) openDb(dname, version, tb);
    result = data!;
    result.success();
  });
};

export const qry = (qry: object) => {
  const { type } = qry as { type: string };
  switch (type) {
    case QRYType.INSERT:
      insert(qry);
      break;
    case QRYType.DELETE:
      del(qry);
      break;
    case QRYType.UPDATE:
      update(qry);
      break;
    case QRYType.SELECT:
      select(qry);
      break;
    case QRYType.INIT_DB:
  }
};

// 是否有db连接
export function isConn() {
  return !!db;
}

export * from './dql';
export * from './dcl';
export * from './defination';
export * from './dml';
export { registerErrhandle, registerWarnhandle } from './errHandle';
