import { select } from './dql';
import { update, insert, del } from './dml';
import { OperationType, DataBase, Table } from '@webdb/core';
import { QRYType } from './enum';
import { indexedDB } from '@webdb/shared';
import { validTableExist } from './help';
import { createStore } from './dbase';

export let dbReq: IDBOpenDBRequest;
export let db: IDBDatabase;

function normalizeParm(qry: DataBase) {
  if (!qry || qry.dname) return false;
}
const openDb = (name: string, version?: number, tables?: Array<Table>) => {
  const idbOpenRequest = (dbReq = indexedDB.open(name, version));
  idbOpenRequest.onsuccess = function () {
    db = idbOpenRequest.result;
  };
  idbOpenRequest.onupgradeneeded = function (event: IDBVersionChangeEvent) {
    console.log('lxh---onupgradeneeded:::', event, tables);
    const { result } = event.target as any;
    db = result;
    if (tables) {
      createStore(tables);
    }
  };
  idbOpenRequest.onerror = function (event) {
    console.log('lxh---onerror:::', event);
  };
  idbOpenRequest.onblocked = function (event) {
    console.log('lxh---onblocked:::', event);
  };
  return idbOpenRequest;
};
export const initDB = (qry: DataBase) => {
  console.log('initdb....', qry);
  if (!qry) return false;
  const { dname, tables, version } = qry;
  // validParams(qry);
  normalizeParm(qry);
  if (!tables) openDb(dname, version);
  const tb = validTableExist(tables);
  if (tb) openDb(dname, version, tb);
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

export * from './dql';
export * from './dcl';
export * from './ddl';
export * from './dml';
