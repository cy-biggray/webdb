import { LRU, arrayIsExistItem, promise } from '@webdb/shared';
import { createDbApi, DataBase, StoreMeta } from './constructor';
import { createMiddleware, noop } from './utils';
// import { initWorker } from './normal';
import { executeProxyHandle } from './executeProxyHandle';
import { SUPPORT_CAPACITY } from './enum';
// import WebWorker from 'web-worker:./worker.ts';
import WebWorker from './worker';

import { registerBuiltInStore, DEFAULT_STORE } from './builtInStore';
import { createQryManager } from './manager';
import ReadWriteLock from './lock';

const lock = ReadWriteLock.getLock();
const arr = [
  'select',
  'select',
  'update',
  'select',
  'update',
  'update',
  'insert'
];
async function test(name: string, i: number) {
  await lock.lock(name);
  console.log('this is 1111---name is::: ', name, ' index is ::', i);
  // setTimeout(() => {
  lock.unLock(name);
  console.log('lxh---执行完成::::', name);
  // }, 2000);
}
for (let index = 0; index < arr.length; index++) {
  test(arr[index], index);
}

setTimeout(async () => {
  console.log('lxh---执行:::新的一轮:::');
  await lock.lock('select');
  setTimeout(() => {
    lock.unLock('select');
    console.log('lxh---执行完成::::', 'select');
  }, 2000);
}, 14000);

// let worker: Worker;
let worker: any;

export { DataBase, Table, FieldArray, FieldMeta } from './constructor';
export const storeCollection: Map<string, object> = new Map();
export const storeCollectionKeys: Array<any> = [];

export * from './enum';
export const version = __VERSION__;
export let activeStore: object | string | null = null;
export const stageDb = new LRU(4);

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
  worker.postMessage = function () {};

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

export const processWorker = (type: SUPPORT_CAPACITY, data: any) => {
  // initWorker() 初始化worker然后再执行db
  // todo...  1. 做请求队列管理  2. 加一个db锁
};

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
  const activeInstance = createStoreInstance(app);
  return activeInstance;
};

export const executeDb = (type: SUPPORT_CAPACITY, data: any) => {
  try {
    if (activeStore) {
      const result = activeStore[type](data);
      return result;
    }
  } catch (error) {
    return promise(noop);
  }

  return promise(noop);
};

export const processNormal = (type: SUPPORT_CAPACITY, data: any) => {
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

function createExecuteManager(app: Record<string, object>) {
  const activeInstance = registerStore(app);
  const qryManager = createQryManager(app);
  addStageInstance(activeInstance);
  setCurrentActive(activeInstance);
  return new Proxy(qryManager, executeProxyHandle);

  // return qryManager;
}

export const createDb = (dBase: DataBase): Record<string, object> => {
  const app = createDbApi(dBase);
  createMiddleware(app);
  const exeManager = createExecuteManager(app);
  app.exec = () => {
    const p = exeManager.initDb(dBase);
    return exeManager;
  };
  return app;
};
