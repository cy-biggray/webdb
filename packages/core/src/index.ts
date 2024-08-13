import {
  isObject,
  LRU,
  arrayIsExistItem,
  promise,
  noop,
  compose,
  promiseResolve,
  isString,
  promiseReject,
  getLength,
  isFunction,
  MiddleContext,
  MiddleContextType,
  initWorker,
  WorkerPool,
  workerPool,
  pickMiddle,
  sortMiddle
} from '@webdb/shared';
import {
  APP,
  createAPP,
  DataBase,
  DatabaseConfig,
  DatabaseContext,
  Store
} from './constructor';
import { executeProxyHandle } from './executeProxyHandle';
import { collectionMethodNames, SupportCapacity } from './common/enum';

import { registerBuiltInStore, DefaultStore } from './builtInStore';
import { createQueryManager } from './manager';
import ReadWriteLock from './lock';
import { AbstractDatabaseOptional } from './implement/index';
import { isSql } from './utils';
import { goTransformSQL } from './transform/transform';
import { TransformSQLOption } from './common/type';
import { CommonConfig } from './common/config';
import { err } from './warning';
import Sql from './sql/sqlite';

const lock = ReadWriteLock.init();

export const sqlParse = new Sql();

export { DataBase, Table, TableFieldMeta } from './constructor';
export const storeCollection: Map<string, AbstractDatabaseOptional> = new Map();
export const storeCollectionKeys: Array<string> = [];
export const version = __VERSION__;
export let activeStore: AbstractDatabaseOptional | null = null;
export let activeDB: IDBDatabase;
// todo... 使用时再new。 因为合并config使用app.exe开始的。
export const stageDb = new LRU(CommonConfig.config.catchCount);

// export const stageDb = new Map();

export enum ACCEPT_TYPE {
  SQL = 'sql',
  NORMAL = 'normal'
}

function selectSource(
  isWorker: boolean
): WorkerPool | AbstractDatabaseOptional {
  let source = null;
  if (source) return source;
  return (source = isWorker ? workerPool || activeStore : activeStore)!;
}

export function createWorkerResultFactory() {
  return function workResultCollect(name: SupportCapacity) {
    return {
      name,
      qry: {},
      onSuccess: noop,
      onError: noop
    };
  };
}

function middleRequestContext(type: string, data: any): object;

function middleRequestContext(context: { type: string; data: any }): object;

function middleRequestContext(): MiddleContext {
  // eslint-disable-next-line prefer-rest-params
  const args = Array.prototype.slice.call(arguments);
  let type: collectionMethodNames, data;
  const firstArg = args.shift();
  if (getLength(args)) {
    type = firstArg;
    data = args.shift();
  } else {
    type = firstArg.type || '';
    data = firstArg.data || '';
  }
  const context = {
    type: MiddleContextType.REQUEST,
    result: {
      type,
      data
    }
  };
  return context;
}
function middleResponseContext(
  type: collectionMethodNames,
  result: typeof Promise.resolve
): MiddleContext {
  const context = {
    type: MiddleContextType.RESPONSE,
    result: {
      type,
      data: result
    }
  };
  return context;
}

function createStoreInstance(app: APP): AbstractDatabaseOptional {
  const { storeType } = app;
  const index = storeCollectionKeys.indexOf(storeType);
  const storeInstace =
    index > -1
      ? storeCollection.get(storeType)
      : storeCollection.get(DefaultStore);
  return storeInstace!;
}

export const registerStore = (app: APP): AbstractDatabaseOptional => {
  const { _context } = app;
  const { stores } = _context;
  // 加载顺序要保证内置store优先进入，放置注册的store重名
  registerBuiltInStore();
  stores.forEach((value: Store, key: string) => {
    if (!arrayIsExistItem(storeCollectionKeys, key)) {
      storeCollection.set(key, value.instance);
      storeCollectionKeys.push(key);
    }
  });
  app.storeKeys = storeCollectionKeys;
  return createStoreInstance(app);
};

async function sendData(
  source: AbstractDatabaseOptional | WorkerPool,
  type: collectionMethodNames,
  data: any
) {
  if (source instanceof WorkerPool) {
    const result = await source.send({ data, type });
    return result;
  }
  const result = await source[type](data, undefined);
  return result;
}
export async function createLock(
  { type, data }: MiddleContext['result'],
  worker: boolean
) {
  const { isSupportMethod = noop } = activeStore!;
  if (!isFunction(isSupportMethod) || !isSupportMethod(type)) {
    err('current store db no exist method!');
    return promiseReject('no existent method!');
  }
  await lock.lock(type);
  try {
    // @ts-ignore
    const result = await sendData(selectSource(worker), type, data);
    lock.unLock(type);
    return result;
  } catch (error) {
    err('locking fail', type);
    lock.unLock(type);
    return promiseReject(noop);
  }
}

export type TransformSQLReturn = {
  type: string;
  data: any;
};

function processStoreAcceptNormalRequest<T>(type: string, parm: T) {
  if (isString(parm) && isSql(parm)) {
    // debugger;
    const { type: sqlType, data } = sqlParse.parse<T>(parm);

    if (!sqlType || !data || !isObject(data)) return { type, data: false };
    return { type: sqlType, data };
  }
  return { type, data: parm };
}

function processStoreAcceptSqlRequest<T>(
  type: string,
  data: T
): TransformSQLReturn {
  if (isSql(data)) return { type, data };
  const {
    type: code,
    result: sql,
    message
  } = goTransformSQL({
    type,
    parm: data
  } as TransformSQLOption);
  if (code !== 0) {
    let errTip = `sql parse fail, code: ${code}`;
    if (message) {
      errTip += ' message: ' + message;
    }
    err(errTip);
    throw new Error(errTip);
  }
  return { type, data: sql![0] };
}

function normalizeMiddleRequestOptions<T>(
  type: collectionMethodNames,
  data: T
): { type: string; data: any } {
  // set get不参与
  if (type === SupportCapacity.SET || type === SupportCapacity.GET)
    return { type, data };
  const { accept = ACCEPT_TYPE.NORMAL } = activeStore!;
  switch (accept) {
    case ACCEPT_TYPE.NORMAL:
      return { ...processStoreAcceptNormalRequest<T>(type, data) };
    case ACCEPT_TYPE.SQL:
      return { ...processStoreAcceptSqlRequest<T>(type, data) };
    default:
      return { type, data };
  }
}

export const executeDb = function <T>(
  this: DatabaseContext,
  type: collectionMethodNames,
  data: T,
  worker = false
): Promise<MiddleContext> {
  const callFn = (response: typeof Promise.resolve) => {
    return this.middleware!(middleResponseContext(type, response)).then(
      (context: MiddleContext) => context.result.data
    );
  };
  const lock = (context: MiddleContext) => {
    return createLock(context.result, worker).then(callFn);
  };
  try {
    if (activeStore) {
      return this.middleware!(
        middleRequestContext(
          normalizeMiddleRequestOptions<T>(type, data)
        ) as MiddleContext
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

export const setCurrentActive = (db: AbstractDatabaseOptional) => {
  activeStore = db;
};
export const addStageInstance = (db: AbstractDatabaseOptional) => {
  // stageDb.put(db.name, db);
};
export const cleanActiveDb = () => {
  activeStore = null;
};

function loadConfig(config: DatabaseConfig) {
  CommonConfig.set(config);
}

function createExecuteManager(app: APP): AbstractDatabaseOptional {
  const activeInstance = registerStore(app);
  const qryManager = createQueryManager(app);
  addStageInstance(activeInstance);
  setCurrentActive(activeInstance!);
  return new Proxy(qryManager, executeProxyHandle);
}

export const registerMiddleware = (app: APP) => {
  const { _context } = app;
  if (!_context) return noop;
  const { middles } = _context;
  return (_context.middleware =
    compose(pickMiddle(sortMiddle(middles))) || ((cb: any) => promiseResolve(cb)));
};

export const createDB = (dBase: DataBase): APP => {
  const app = createAPP(dBase);
  initWorker();
  const exeManager = createExecuteManager(app);
  registerMiddleware(app);
  loadConfig(app.config);
  app.exec = async (): Promise<AbstractDatabaseOptional> => {
    const { result } = await exeManager.initDB(dBase);
    activeDB = result;
    return exeManager;
  };
  return app;
};

export * from './implement/index';
export * from './common/enum';
export { err as errHandler, warn as warnHandler } from './warning';
export * from './warning';
// export * from './common/valid';
// export * from './common/type';
