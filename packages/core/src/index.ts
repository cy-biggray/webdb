import {
  LRU,
  arrayIsExistItem,
  promise,
  noop,
  compose,
  promiseResolve,
  isObject,
  isString,
  promiseReject,
  getLength,
  isFunction,
  MiddleContextType
} from '@webdb/shared';
import { createDBAPP, DataBase, DbConfig, StoreMeta } from './constructor';
import { executeProxyHandle } from './executeProxyHandle';
import { SUPPORT_CAPACITY } from './common/enum';
// import WebWorker from 'web-worker:./worker.ts';

import { registerBuiltInStore, DEFAULT_STORE } from './builtInStore';
import { createQryManager, sqlParse } from './manager';
import ReadWriteLock from './lock';
import { DB } from './implement/index';
import { isSql } from './utils';
import { goTransformSQL } from './transform/transform';
import { TO_SQL } from './common/type';
import { CommonConfig } from './common/config';
import { err } from './warning';

const lock = ReadWriteLock.init();

let worker: Worker;

export { DataBase, Table, FieldMeta } from './constructor';
export const storeCollection: Map<string, object> = new Map();
export const storeCollectionKeys: Array<any> = [];
export const version = __VERSION__;
export let activeStore: object | string | null | DB = null;
export let activeDB:IDBDatabase
// todo... 使用时再new。 因为合并config使用app.exe开始的。
export const stageDb = new LRU(CommonConfig.config.catchCount);

export enum ACCEPT_TYPE {
  SQL = 'sql',
  NORMAL = 'normal'
}
export function createWorkerResultFactory() {
  return function workResultCollect(name: SUPPORT_CAPACITY) {
    return {
      name,
      qry: {},
      onSuccess: noop,
      onError: noop
    };
  };
}
export interface qryManagerInstance {
  [key: string]: any;
}

function createRequestMiddleContext(type: string, data: any): object;

function createRequestMiddleContext(context: {
  type: string;
  data: any;
}): object;

function createRequestMiddleContext() {
  // eslint-disable-next-line prefer-rest-params
  const args = Array.prototype.slice.call(arguments);
  let type, data;
  const firstArg = args.shift();
  if (getLength(args)) {
    type = firstArg;
    data = args.shift();
  } else {
    type = firstArg.type || '';
    data = firstArg.data || '';
  }
  const context = {
    type: 'request',
    request: {
      type,
      data
    }
  };
  return context;
}
function createResponseMiddleContext(type: string, result: any) {
  const context = {
    type: 'response',
    response: {
      type,
      result
    }
  };
  return context;
}

function createStoreInstance(app: Record<string, object>) {
  const { storeType } = app;
  const index = storeCollectionKeys.indexOf(storeType);
  const storeInstace =
    index > -1
      ? // @ts-ignore
        storeCollection.get(storeType)
      : storeCollection.get(DEFAULT_STORE);
  return storeInstace;
}

export const registerStore = (app: Record<string, object>) => {
  const { _context } = app;
  // @ts-ignore
  const { storePlugins } = _context;
  // 加载顺序要保证内置store优先进入，放置注册的store重名
  registerBuiltInStore();
  storePlugins.forEach((value: StoreMeta, key: string) => {
    if (!arrayIsExistItem(storeCollectionKeys, key)) {
      storeCollection.set(key, { ...(value.instance || {}), name: value.name });
      storeCollectionKeys.push(key);
    }
  });
  app.storeKeys = storeCollectionKeys;
  return createStoreInstance(app);
};

export async function createLock({ type, data }: { type: string; data: any }) {
  const { isSupportMethod = noop } = activeStore as DB;
  if (!isFunction(isSupportMethod) || !isSupportMethod(type)) {
    err('current store db no exist method!');
    return promiseReject('no existent method!');
  }
  await lock.lock(type);
  try {
    const result = await activeStore![type](data);
    lock.unLock(type);
    return result;
  } catch (error) {
    err('locking fail', type);
    lock.unLock(type);
    return promiseReject(noop);
  }
}

function processStoreAcceptNormalRequest(type: string, parm: unknown) {
  if (isString(parm) && isSql(parm)) {
    // debugger;
    const { type: sqlType, data } = sqlParse.parse(parm as string);

    if (!sqlType || !data || !isObject(data)) return { type, data: false };
    return { type: sqlType, data };
  }
  return { type, data: parm };
}

function processStoreAcceptSqlRequest(type: string, data: unknown) {
  if (isSql(data)) return { type, data };
  // debugger;
  const {
    type: code,
    result: sql,
    message
  } = goTransformSQL({
    type,
    parm: data
  } as TO_SQL);
  if (code !== 0) {
    let errTip = `sql parse fail, code: ${code}`;
    if (message) {
      errTip += ' message: ' + message;
    }
    err(errTip);
    throw errTip;
  }
  return { type, data: sql };
}

function createRequestParm(
  type: SUPPORT_CAPACITY,
  data: any
): { type: string; data: any } {
  // set get不参与
  if (type === 'set' || type === 'get') return { type, data };
  const { accept = ACCEPT_TYPE.NORMAL } = activeStore as DB;
  switch (accept) {
    case ACCEPT_TYPE.NORMAL:
      return { ...processStoreAcceptNormalRequest(type, data) };
    case ACCEPT_TYPE.SQL:
      return { ...processStoreAcceptSqlRequest(type, data) };
    default:
      return { type, data };
  }
}

export const executeDb = function (
  this: any,
  type: SUPPORT_CAPACITY,
  data: any
) {
  const handleResponse = (response: unknown) => {
    return this.middleware(createResponseMiddleContext(type, response)).then(
      (res: any) => res.response.result
    );
  };
  const lock = (context: MiddleContextType) => {
    return createLock(context.request).then(handleResponse);
  };
  try {
    if (activeStore) {
      return this.middleware(
        createRequestMiddleContext(createRequestParm(type, data))
      ).then(lock);
    } else {
      err('not find activeStore');
      return promise(noop);
    }
  } catch (error) {
    err(error);
    return promise(noop);
  }
};

export const setCurrentActive = (db: object | any) => {
  activeStore = db;
};
export const addStageInstance = (db: any) => {
  stageDb.put(db.type, db);
};
export const cleanActiveDb = () => {
  activeStore = null;
};

function initSystemConfig(config: DbConfig) {
  CommonConfig.set(config);
}

function createExecuteManager(app: Record<string, object>) {
  const activeInstance = registerStore(app);
  const qryManager = createQryManager(app);
  addStageInstance(activeInstance);
  setCurrentActive(activeInstance);
  return new Proxy(qryManager, executeProxyHandle);
}

export const registerMiddleware = (app: any) => {
  const { _context } = app;
  if (!_context) return noop;
  const { middles } = _context;
  return (_context.middleware =
    compose(middles) || ((cb: any) => promiseResolve(cb)));
};

export const createDb = (dBase: DataBase): Record<string, object> => {
  const app = createDBAPP(dBase);
  const exeManager = createExecuteManager(app);
  registerMiddleware(app);
  initSystemConfig(app.config);
  app.exec =async () => {
   const {result} =  await exeManager.initDb(dBase);
   activeDB = result;
   return exeManager
  };
  return app;
};

export * from './implement/index';
export * from './common/enum';
export { err as errHandler, warn as warnHandler } from './warning';
// export * from './common/valid';
// export * from './common/type';
