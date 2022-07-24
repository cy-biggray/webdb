import {
  def,
  proto,
  LRU,
  arrayIsExistItem,
  WorkPool,
  promise
} from '@webdb/shared';
import { createDbApi, DataBase, StoreMeta } from './constructor';
import { createMiddleware } from './utils';
// import { initWorker } from './normal';
// import { executeProxyHandle } from './executeProxyHandle';
import { OperationType, UseModel } from './enum';
import WebWorker from 'web-worker:./worker.ts';
import { registerBuiltInStore, DEFAULT_STORE } from './builtInStore';
import { createQryManager } from './manager';
import { noop } from 'packages/collection/help';

// let worker: Worker;
let worker: any;

export { DataBase, Table, FieldArray, FieldMeta } from './constructor';
export const storeCollection: Map<string, object> = new Map();
export const storeCollectionKeys: Array<any> = [];

export * from './enum';
export const version = __VERSION__;
export let activeStore: object | string | null = null;
// todo... 4
export const stageDb = new LRU(4);

export function createWorkerResultFactory() {
  return function workResultCollect(name: OperationType) {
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
  worker.postMessage = function () {};

  // app.worker = worker;
  return function createWorkerCtx() {
    // worker.onmessage = function (e) {};
    const workerCtx = {
      send(data: any) {
        worker.postMessage(data);
        // return
      },
      clear() {
        worker.terminate();
      }
    };
    return workerCtx;
  };
}

function createStoreInstance(app: Record<string, object>) {
  const { storeType, config } = app;
  const index = storeCollectionKeys.indexOf(storeType);
  const storeInstace =
    index > -1
      ? // @ts-ignore
        storeCollection.get(storeType)
      : storeCollection.get(DEFAULT_STORE);
  // const storeInstace = (app.active = {
  //   active:
  //     index > -1
  //       ? // @ts-ignore
  //         storeCollection.get(storeType)
  //       : storeCollection.get(DEFAULT_STORE)
  // });

  return storeInstace;
}

export const registerStore = (app: Record<string, object>) => {
  const { _context, storeType } = app;
  // @ts-ignore
  const { storePlugins, config } = _context;
  // 加载顺序要保证内置store优先进入，放置注册的store重名
  registerBuiltInStore();
  storePlugins.forEach((value: StoreMeta, key: string) => {
    if (!arrayIsExistItem(storeCollectionKeys, key)) {
      storeCollection.set(key, value.instance);
      storeCollectionKeys.push(key);
    }
  });
  app.storeKeys = storeCollectionKeys;
  const activeInstance = createStoreInstance(app);
  return activeInstance;
};

export const executeDb = (type: OperationType, data: any) => {
  console.log('lxh--executedb', activeStore, type, data);
  try {
    if (activeStore) {
      const result = activeStore[type](data);
      console.log('lxh---result:::', result);
      return result;
    }
  } catch (error) {
    console.log('lxh---err', error);
    return promise(noop);
  }

  return promise(noop);
};

export const processWorker = (type: OperationType, data: any) => {
  console.log('ff', type, data);
  // initWorker() 初始化worker然后再执行db
};

export const processNormal = (type: OperationType, data: any) => {
  // 直接执行db
  return executeDb(type, data);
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

function processDbLogic(qryManager: qryManagerInstance) {
  return qryManager;
}
function createExecuteManager(app: Record<string, object>) {
  const activeInstance = registerStore(app);
  const qryManager = createQryManager(app);
  addStageInstance(activeInstance);
  setCurrentActive(activeInstance);
  // const executeProxy = new Proxy(qryManager, executeProxyHandle);
  // return executeProxy;
  // return processDbLogic(qryManager);
  return qryManager;
}
export const createDb = (dBase: DataBase): Record<string, object> => {
  const app = createDbApi(dBase);
  createMiddleware(app);
  const exeManager = createExecuteManager(app);
  app.exec = () => {
    const p = exeManager.initDb(dBase);
    console.log('pppp', p);
    return exeManager;
  };
  return app;
};
