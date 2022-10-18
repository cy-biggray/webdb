import {
  LRU,
  arrayIsExistItem,
  promise,
  noop,
  compose,
  promiseResolve,
  isObject,
  isString,
  promiseReject
} from '@webdb/shared';
import { createDBAPP, DataBase, StoreMeta } from './constructor';
import { executeProxyHandle } from './executeProxyHandle';
import { SUPPORT_CAPACITY } from './common/enum';
// import WebWorker from 'web-worker:./worker.ts';
import WebWorker from './worker';

import { registerBuiltInStore, DEFAULT_STORE } from './builtInStore';
import { createQryManager, sqlParse } from './manager';
import ReadWriteLock from './lock';
import { DB } from './implement/index';
import { isSql } from './utils';
import { gotransformSQL } from './transform/transform';
import { TO_SQL } from './common/type';
import { globlaCommonConfig } from './common/config';
import { warn } from './warning';

// const a = sql.parse(
//   'select *,a,b as b1 from tb1,tb2 join tb3 on tb3.a = tb2.a  where a=1 or b=2  and c=3 or d>4  and e=5 order by a ASC Limit 1,3'
// );
// const a = sql.parse('delete from tb1 where a=1 and b=2');
// const a = sql.parse('insert into tb12(a,b,c,d) values(1,2,3) ');
// const a = sql.parse(`update tb1 set a=1 , b=2 where a=1 and b=sds`);

const lock = ReadWriteLock.init();

let worker: Worker;

export { DataBase, Table, FieldMeta } from './constructor';
export const storeCollection: Map<string, object> = new Map();
export const storeCollectionKeys: Array<any> = [];
export const version = __VERSION__;
export let activeStore: object | string | null | DB = null;
export const stageDb = new LRU(globlaCommonConfig.catchCount);

export enum ACCEPT_TYPE {
  SQL = 'sql',
  NORMAL = 'normal'
}
export function createWorkerResultFactory() {
  return function workResultCollect(name: SUPPORT_CAPACITY) {
    return {
      name,
      qry: {},
      onSuccess: () => {},
      onError: () => {}
    };
  };
}
export interface qryManagerInstance {
  [key: string]: any;
}

function initWorker(app: Record<string, object>) {
  // const resultFn = createWorkerResultFactory();
  // const workPool = new WorkPool(2);
  // const workT = workPool.assign();
  worker = new WebWorker();
  worker.onmessage = function () {};

  // app.worker = worker;
  return function createWorkerCtx() {
    // worker.onmessage = function (e) {};
    const workerCtx = {
      send(data: any) {
        worker.postMessage(data);
      },
      clear() {
        worker.terminate();
      }
    };
    return workerCtx;
  };
}

function createRequestMiddleContext(type: string, data: any) {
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
      storeCollection.set(key, value.instance);
      storeCollectionKeys.push(key);
    }
  });
  app.storeKeys = storeCollectionKeys;
  return createStoreInstance(app);
};

export async function createLock({ type, data }: { type: string; data: any }) {
  const { isSupportMethod = noop } = activeStore as DB;
  if (!isSupportMethod(type)) {
    return promiseReject('no existent method!');
  }
  await lock.lock(type);
  try {
    const result = activeStore![type](data);
    lock.unLock(type);
    return result;
  } catch (error) {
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
  const sql = gotransformSQL(data as TO_SQL);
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
  try {
    if (activeStore) {
      return this.middleware(createRequestMiddleContext(type, data)).then(() =>
        createLock(createRequestParm(type, data)).then(response =>
          this.middleware(createResponseMiddleContext(type, response)).then(
            (res: any) => res.response.result
          )
        )
      );
    }
  } catch (error) {
    return promise(noop);
  }

  return promise(noop);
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
  app.exec = () => {
    registerMiddleware(app);
    exeManager.initDb(dBase);
    return exeManager;
  };
  return app;
};

export * from './implement/index';
export * from './common/enum';
// export * from './common/valid';
// export * from './common/type';
