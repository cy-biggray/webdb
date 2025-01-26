import {
  promise,
  noop,
  compose,
  promiseReject,
  MiddleContext,
  MiddleContextType,
  WorkerPool,
  workerPool,
  pickMiddle,
  sortMiddle,
  Context,
  get,
  promiseResolve,
  Compose,
  MiddleContextResult,
  errHandle,
  registerErrhandle,
  registerWarnhandle
} from '@dswda/shared';
import { APP, createAPP } from './constructor';
import {
  SupportCapacity,
  AbstractDB,
  ResolveType,
  ResultData,
  API,
  collectionMethod
} from '@dswda/types';

import { registerBuiltInStore } from './builtInStore';
import { createQueryManager } from './manager';
import ReadWriteLock from './lock';

const lock = ReadWriteLock.init();

export { TableFieldMeta, Table } from '@dswda/types';
export const version = __VERSION__;
export let activeStore: AbstractDB | null = null;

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

function createSource() {
  let source: WorkerPool | AbstractDB | null;
  return function selectSource(
    useWorker: boolean
  ): WorkerPool | AbstractDB | null {
    if (source) return source;
    return (source = useWorker ? workerPool || activeStore : activeStore)!;
  };
}

function createRequestMiddleContext(
  type: collectionMethod,
  data: Array<any>
): Context {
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
  type: collectionMethod,
  result: ResolveType,
  requestContext?: MiddleContext
): Context {
  const context: MiddleContext = {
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

export const registerStore = (app: APP): AbstractDB => {
  const { storeType } = app;
  // 加载顺序要保证内置store优先进入，防止注册的store重名
  const store = storeType.get();
  if (!store) {
    errHandle('No store found');
    throw new Error('No store found');
  }
  return store;
};

async function sendData(
  source: AbstractDB | WorkerPool,
  type: collectionMethod,
  args: Array<any> // reset param
) {
  if (source instanceof WorkerPool) {
    const result = await source.send({ args, type });
    return result;
  }
  const method = (source as AbstractDB)[type].bind(source);
  // @ts-ignore
  const result = await method(...args);
  return result;
}
export async function createLock(
  app: APP,
  result: MiddleContextResult,
  useWorker: boolean
) {
  const { type, data } = result;

  if (!activeStore!.isSupportMethod(type)) {
    errHandle('current store db no exist method!');
    return promiseReject(`no existent method!,type:${type}`);
  }
  if (app.config.lock) {
    await lock.lock(type);
  }
  try {
    const source = selectSource(useWorker);
    if (!source) {
      errHandle('send data fail', type);
      return promiseReject('Data source loading failure');
    }
    const result = await sendData(source, type, data);
    if (app.config.lock) {
      lock.unLock(type);
    }
    return result;
  } catch (error) {
    errHandle(`send data fail,type: ${type}`, error);
    if (app.config.lock) {
      lock.unLock(type);
    }
    throw error;
  }
}

export function executeDb(
  this: APP,
  type: collectionMethod,
  data: Array<any>,
  useWorker = false
): Promise<ResultData> {
  let requestContext: Context = {
    request: undefined,
    response: undefined
  };
  if (!activeStore) {
    errHandle('not find activeStore');
    return promise(noop);
  }
  let responseContext: Context;
  const responseCallBack = (response: ResolveType) => {
    responseContext = middleResponseContext(
      type,
      response,
      requestContext.request
    );
    if (!this._context.middleware) {
      const data = get(responseContext, 'response.result.data', '');
      return promiseResolve(data);
    }
    return this._context
      .middleware(responseContext)
      .then((context: MiddleContext) =>
        get(context, 'response.result.data', '')
      );
  };
  const lock = (context: Context) => {
    if (!context.request) {
      return promiseReject('Request parameter execption');
    }
    return createLock(this, context.request.result, useWorker).then(
      responseCallBack
    );
  };

  try {
    requestContext = createRequestMiddleContext(type, data);
    if (!this._context.middleware) {
      return Promise.resolve(requestContext).then(lock);
    }
    return this._context.middleware(requestContext).then(lock);
  } catch (error) {
    errHandle('Execution error', error);
    throw error;
  }
}

export const setCurrentActive = (db: AbstractDB) => {
  activeStore = db;
};

export const cleanActiveDb = () => {
  activeStore = null;
};

function createExecuteManager(app: APP): API {
  const activeInstance = registerStore(app);
  const api = createQueryManager(app);
  setCurrentActive(activeInstance);
  return api;
}

export const registerMiddleware = (app: APP): Compose | undefined => {
  const { _context } = app;
  if (!_context) return undefined;
  const { middles } = _context;
  if (!middles.length) {
    return undefined;
  }
  const loadCompose = compose(pickMiddle(sortMiddle(middles)));
  _context.middleware = loadCompose;
  return _context.middleware;
};

export function createDB(): APP {
  const app = createAPP();
  registerBuiltInStore(app);
  return app;
}

export function appStart(app?: APP) {
  if (!app) {
    // 简化模式
    app = createDB();
  }
  registerMiddleware(app);
  const api = createExecuteManager(app);
  return api;
}

export * from './common';
export * from './help';
export * from './constructor';
export { registerErrhandle, registerWarnhandle };
