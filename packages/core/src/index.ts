/**
 * dswda 核心模块
 *
 * 提供数据库操作的核心功能：
 * - 应用创建和启动
 * - 中间件管理
 * - 数据源切换
 * - 操作执行和锁管理
 */

import {
  compose,
  promiseReject,
  MiddleContext,
  MiddleContextType,
  WorkerPool,
  workerPool,
  sortMiddle,
  Context,
  get,
  promiseResolve,
  Compose,
  MiddleContextResult,
  errHandle,
  registerErrhandle,
  registerWarnhandle,
  MiddleConfig,
  Middle,
  Next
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
import type {
  ExecuteDb,
  OperationArgs,
  RequestOperationContext
} from './common';
import ReadWriteLock from './lock';

// ============================================================================
// 版本和类型导出
// ============================================================================

export type { TableFieldMeta, Table } from '@dswda/types';
export const version = __VERSION__;

// ============================================================================
// 状态管理
// ============================================================================

/**
 * 存储上下文管理器
 * 封装全局状态，提供统一的访问接口
 */
class StoreContext {
  private _activeStore: AbstractDB | null = null;
  private _lock: ReadWriteLock = ReadWriteLock.init();

  /** 获取当前激活的存储实例 */
  get activeStore(): AbstractDB | null {
    return this._activeStore;
  }

  /** 设置当前激活的存储实例 */
  setActiveStore(store: AbstractDB): void {
    this._activeStore = store;
  }

  /** 清除当前激活的存储实例 */
  clearActiveStore(): void {
    this._activeStore = null;
  }

  /** 获取锁实例 */
  get lock(): ReadWriteLock {
    return this._lock;
  }

  /**
   * 获取数据源
   * @param useWorker 是否使用 Worker
   */
  getSource(useWorker: boolean): WorkerPool | AbstractDB | null {
    if (useWorker && workerPool) {
      return workerPool;
    }
    return this._activeStore;
  }
}

// 全局上下文实例
const storeContext = new StoreContext();

type StoreMethod<TResult> = (...params: OperationArgs) => TResult;

function isStoreMethod<TResult>(
  method: unknown
): method is StoreMethod<TResult> {
  return typeof method === 'function';
}

// 兼容性导出（保持向后兼容）
export const setCurrentActive = (db: AbstractDB) => {
  storeContext.setActiveStore(db);
};

export const cleanActiveDb = () => {
  storeContext.clearActiveStore();
};

// 用于外部访问的 getter
export const getActiveStore = (): AbstractDB | null => {
  return storeContext.activeStore;
};

// 为了向后兼容，保留 activeStore 变量（但通过 getter 访问）
export { storeContext };

// ============================================================================
// 中间件上下文创建
// ============================================================================

/**
 * 创建请求阶段的中间件上下文
 */
function createRequestContext(
  type: collectionMethod,
  data: OperationArgs
): Context {
  return {
    request: {
      type: MiddleContextType.REQUEST,
      result: { type, data }
    },
    response: undefined
  };
}

/**
 * 创建响应阶段的中间件上下文
 */
function createResponseContext(
  type: collectionMethod,
  result: ResolveType,
  requestContext?: RequestOperationContext
): Context {
  return {
    request: requestContext,
    response: {
      type: MiddleContextType.RESPONSE,
      result: { type, data: result }
    }
  };
}

// ============================================================================
// 数据发送
// ============================================================================

/**
 * 向数据源发送操作请求
 */
async function sendData<R = unknown>(
  source: AbstractDB | WorkerPool,
  type: collectionMethod,
  args: OperationArgs
): Promise<R> {
  if (source instanceof WorkerPool) {
    return source.send<R>({ args, type });
  }

  const store = source;
  const method = store[type];

  if (!isStoreMethod<Promise<R>>(method)) {
    throw new Error(`Method "${type}" not found on store`);
  }

  return method.apply(store, args);
}

// ============================================================================
// 锁和执行管理
// ============================================================================

/**
 * 带锁的操作执行
 */
async function executeWithLock<R = unknown>(
  app: APP,
  result: MiddleContextResult<OperationArgs>,
  useWorker: boolean
): Promise<R> {
  const type = result.type;
  const data = result.data;
  const activeStore = storeContext.activeStore;

  if (!activeStore) {
    errHandle('No active store found');
    return promiseReject('No active store found');
  }

  if (!activeStore.isSupportMethod(type)) {
    errHandle(`Method "${type}" not supported by current store`);
    return promiseReject(`Method "${type}" not supported`);
  }

  const useLock = app.config.lock;

  // 获取锁
  if (useLock) {
    await storeContext.lock.lock(type);
  }

  try {
    const source = storeContext.getSource(useWorker);
    if (!source) {
      errHandle('Failed to get data source');
      return promiseReject('Data source not available');
    }

    const result = await sendData<R>(source, type, data);
    return result;
  } catch (error) {
    errHandle(`Operation failed: ${type}`, error);
    throw error;
  } finally {
    // 确保释放锁
    if (useLock) {
      storeContext.lock.unLock(type);
    }
  }
}

function executeDbWithApp<R = unknown>(
  app: APP,
  type: collectionMethod,
  data: OperationArgs,
  useWorker = false
): Promise<ResultData<R>> {
  const activeStore = storeContext.activeStore;

  if (!activeStore) {
    errHandle('No active store found');
    return promiseReject('No active store found');
  }

  // 创建请求上下文
  const requestContext = createRequestContext(type, data);

  // 处理响应的回调
  const handleResponse = (response: ResultData<R>): Promise<ResultData<R>> => {
    const responseContext = createResponseContext(
      type,
      response,
      requestContext.request
    );

    if (!app._context.middleware) {
      const resultData = get<ResultData<R> | undefined>(
        responseContext,
        'response.result.data'
      );
      if (!resultData) {
        return promiseReject(new Error('Invalid response context'));
      }
      return Promise.resolve(resultData);
    }

    return app._context.middleware(responseContext).then((ctx: Context) => {
      const resultData = get<ResultData<R> | undefined>(
        ctx,
        'response.result.data'
      );
      if (!resultData) {
        throw new Error('Invalid response context');
      }
      return resultData;
    });
  };

  // 执行操作的回调
  const executeOperation = (context: Context): Promise<ResultData<R>> => {
    if (!context.request) {
      return promiseReject('Invalid request context');
    }
    return executeWithLock<ResultData<R>>(
      app,
      context.request.result,
      useWorker
    ).then(handleResponse);
  };

  try {
    // 如果有中间件，先执行请求中间件
    if (app._context.middleware) {
      return app._context.middleware(requestContext).then(executeOperation);
    }

    // 没有中间件，直接执行
    return Promise.resolve(requestContext).then(executeOperation);
  } catch (error) {
    errHandle('Execution error', error);
    throw error;
  }
}

/**
 * 执行数据库操作
 * 这是核心执行函数，处理中间件和锁
 */
export function executeDb<R = unknown>(
  this: APP,
  type: collectionMethod,
  data: OperationArgs,
  useWorker = false
): Promise<ResultData<R>> {
  return executeDbWithApp(this, type, data, useWorker);
}

// ============================================================================
// 注册和初始化
// ============================================================================

/**
 * 注册存储实例
 */
export function registerStore(app: APP): AbstractDB {
  const store = app.storeType.get();

  if (!store) {
    const error = new Error('No store registered');
    errHandle(error.message);
    throw error;
  }

  return store;
}

/**
 * 注册中间件
 */
export function registerMiddleware(app: APP): Compose | undefined {
  if (!app._context || !app._context.middles.length) {
    return undefined;
  }

  const sortedMiddles = sortMiddle(app._context.middles);
  const pickedMiddles = pickMiddleByContext(sortedMiddles);
  const composedMiddleware = compose(pickedMiddles);

  app._context.middleware = composedMiddleware;
  return composedMiddleware;
}

function pickMiddleByContext(middles: Array<MiddleConfig>): Array<Middle> {
  return middles.map(middle => {
    return (context: Context, next: Next): MiddleContext | void => {
      if (
        middle.type === MiddleContextType.REQUEST &&
        (context.response ||
          context.request?.type !== MiddleContextType.REQUEST)
      ) {
        next();
        return context.request!;
      }

      if (
        middle.type === MiddleContextType.RESPONSE &&
        context.response?.type !== MiddleContextType.RESPONSE
      ) {
        next();
        return context.response!;
      }

      return middle.setup(context, next);
    };
  });
}

/**
 * 创建执行管理器
 */
function createExecuteManager(app: APP): API {
  const activeInstance = registerStore(app);
  const executeDbForApp: ExecuteDb = <R = unknown>(
    type: collectionMethod,
    data: OperationArgs,
    useWorker?: boolean
  ): Promise<ResultData<R>> => {
    return executeDbWithApp(app, type, data, useWorker);
  };
  const api = createQueryManager(
    app,
    executeDbForApp,
    getActiveStore,
    setCurrentActive
  );
  storeContext.setActiveStore(activeInstance);
  return api;
}

// ============================================================================
// 公开 API
// ============================================================================

/**
 * 创建数据库应用实例
 * @returns APP 实例
 */
export function createDB(): APP {
  const app = createAPP();
  registerBuiltInStore(app);
  return app;
}

/**
 * 启动应用并返回 API
 * @param app 可选的 APP 实例，如果不传则创建新实例
 * @returns API 实例
 */
export function appStart(app?: APP): API {
  if (!app) {
    app = createDB();
  }

  registerMiddleware(app);
  return createExecuteManager(app);
}

// ============================================================================
// 导出
// ============================================================================

export * from './common';
export * from './help';
export * from './constructor';
export { registerErrhandle, registerWarnhandle };

// 为了向后兼容，导出 activeStore getter
Object.defineProperty(module.exports, 'activeStore', {
  get: () => storeContext.activeStore,
  enumerable: true
});
