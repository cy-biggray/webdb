import {
  arrayIsExistItem,
  promise,
  noop,
  compose,
  promiseReject,
  getLength,
  isFunction,
  MiddleContext,
  MiddleContextType,
  WorkerPool,
  workerPool,
  pickMiddle,
  sortMiddle,
  Context,
  get
} from '@dswda/shared';
import {
  APP,
  createAPP,
  DataBase,
  DatabaseConfig,
  DatabaseContext,
  Store
} from './constructor';
import { executeProxyHandle } from './execManagerProxy';
import { collectionMethodNames, SupportCapacity } from './common/enum';

import { registerBuiltInStore, DefaultStore } from './builtInStore';
import { createQueryManager } from './manager';
import ReadWriteLock from './lock';
import { AbstractDatabaseOptional } from './implement/index';
import { CommonConfig } from './common/config';
import { err } from './warning';

const lock = ReadWriteLock.init();

export { DataBase, Table, TableFieldMeta } from './constructor';
export const storeCollection: Map<string, AbstractDatabaseOptional> = new Map();
export const storeCollectionKeys: Array<string> = [];
export const version = __VERSION__;
export let activeStore: AbstractDatabaseOptional | null = null;

export enum AcceptType {
  SQL = 'sql',
  NORMAL = 'normal'
}

const selectSource = createSource();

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

function createSource(): Function {
  let source: WorkerPool | AbstractDatabaseOptional;
  return function selectSource(
    useWorker: boolean
  ): WorkerPool | AbstractDatabaseOptional {
    if (source) return source;
    return (source = useWorker ? workerPool || activeStore! : activeStore!)!;
  };
}

function createRequestMiddleContext(type: string, data: any): Context;

function createRequestMiddleContext(context: {
  type: string;
  data: any;
}): Context;

function createRequestMiddleContext(): Context {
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
  return {
    request: context,
    response: undefined
  };
}
function middleResponseContext(
  type: collectionMethodNames,
  result: typeof Promise.resolve,
  requestContext: MiddleContext
): Context {
  const context = {
    type: MiddleContextType.RESPONSE,
    result: {
      type,
      data: result
    }
  };
  return {
    request: requestContext,
    response: context
  };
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
  // 加载顺序要保证内置store优先进入，防止注册的store重名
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
  useWorker: boolean
) {
  const { isSupportMethod = noop } = activeStore!;
  if (!isFunction(isSupportMethod) || !isSupportMethod(type)) {
    err('current store db no exist method!');
    return promiseReject(`no existent method!,type:${type}`);
  }
  await lock.lock(type);
  try {
    const result = await sendData(selectSource(useWorker), type, data);
    lock.unLock(type);
    return result;
  } catch (error) {
    err('locking fail', type);
    lock.unLock(type);
    return promiseReject(noop);
  }
}

export const executeDb = function <T>(
  this: DatabaseContext,
  type: collectionMethodNames,
  data: T,
  useWorker = false
): Promise<MiddleContext> {
  // eslint-disable-next-line prefer-const
  let requestContext: Context;
  let responseContext: Context;
  const callFn = (response: typeof Promise.resolve) => {
    responseContext = middleResponseContext(
      type,
      response,
      requestContext.request
    );
    return this.middleware!(responseContext).then((context: MiddleContext) =>
      get(context, 'response.result.data', '')
    );
  };
  const lock = (context: Context) => {
    return createLock(context.request.result, useWorker).then(callFn);
  };
  try {
    if (activeStore) {
      requestContext = createRequestMiddleContext(type, data);
      return this.middleware!(requestContext).then(lock);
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

export const cleanActiveDb = () => {
  activeStore = null;
};

function loadConfig(config: DatabaseConfig) {
  CommonConfig.set(config);
}

function createExecuteManager(app: APP): AbstractDatabaseOptional {
  const activeInstance = registerStore(app);
  const api = createQueryManager(app);
  setCurrentActive(activeInstance!);
  // return new Proxy(api, executeProxyHandle);
  return api;
}

export const registerMiddleware = (app: APP) => {
  const { _context } = app;
  if (!_context) return noop;
  const { middles } = _context;
  return (_context.middleware = compose(pickMiddle(sortMiddle(middles))));
};

export const createDB = (dBase: DataBase): APP => {
  const app = createAPP(dBase);
  let api: AbstractDatabaseOptional;
  app.start = function () {
    registerMiddleware(app);
    loadConfig(app.config);
    api = createExecuteManager(app);
    return api;
  };

  app.exec = async (): Promise<any> => {
    const { result } = await api.initDB(dBase);
    return result;
  };
  return app;
};

export * from './implement/index';
export * from './common';
export { err as errHandler, warn as warnHandler } from './warning';
export * from './warning';
export * from './help';
export * from './constructor';
