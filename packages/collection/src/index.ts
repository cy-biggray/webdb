import { DataBase, Table } from '@dswda/types';
import { ResultType } from './enum';
import { indexedDB, isString } from '@dswda/shared';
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

export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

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
  return resultCB(ResultType.DDL, async callBackOptions => {
    if (!supportEstimate) {
      callBackOptions.error(
        'The current browser does not support storage statistics'
      );
      return;
    }
    const { usage } = await navigator.storage.estimate();
    const usageInMB = (usage! / (1024 * 1024)).toFixed(2);
    callBackOptions.data.result = [usageInMB];
    callBackOptions.success();
  });
};
export const residueSize = () => {
  return resultCB(ResultType.DDL, async callBackOptions => {
    if (!supportEstimate) {
      callBackOptions.error(
        'The current browser does not support storage statistics'
      );
      return;
    }
    const { usage, quota } = await navigator.storage.estimate();
    const remainingInMB = ((quota! - usage!) / (1024 * 1024)).toFixed(2);
    callBackOptions.data.result = [remainingInMB];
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
 * @param options
 * @returns
 */
export const initDB = (options: DataBase) => {
  return resultCB(ResultType.DDL, callBackOptions => {
    // 如果当前有连接，则强制关闭
    if (isConn()) closeDB();
    if (!options) return false;
    const { dname, tables, version } = options;
    normalizeParm(options);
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
export const createDB = (options: DataBase) => {
  // todo...有问题。 见问题1
  return initDB(options);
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
export * from './operation';

export default () => true;
