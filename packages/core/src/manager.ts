/**
 * 查询管理器
 *
 * 提供数据库操作的 API 接口，包括：
 * - CRUD 操作（select, insert, update, delete）
 * - DDL 操作（createDB, createTable, dropTable, alterTable）
 * - 工具方法（storeNames, switchOrigin 等）
 */

import {
  UseModel,
  SupportCapacity,
  collectionMethod,
  AbstractDB,
  AbstractDatabaseOptional,
  UpdateType,
  InsertType,
  QueryOptions,
  AcceptType,
  DeleteType,
  InsertTypeMeta,
  API,
  Table,
  AlterTable,
  ReturnType,
  ResultData,
  DataBaseInfo,
  TableDefine,
  OpenDBSuccess,
  QueryResult,
  InsertResult,
  UpdateResult,
  DeleteResult,
  StorageSizeResult,
  SqlResult,
  TableMutationResult,
  DatabaseDeleteResult
} from '@dswda/types';

import { def, initWorker, objectIterator, promiseReject } from '@dswda/shared';
import {
  normalizeUpdateOptions,
  normalizeDeleteOptions,
  normalizeInsertOptions,
  normalizeSelectOptions,
  normalizeDatabaseOptions
} from './help';
import { APP } from './constructor';

type ExecuteDb = <R = unknown>(
  this: APP,
  type: collectionMethod,
  data: unknown[],
  useWorker?: boolean
) => Promise<ResultData<R>>;

type GetActiveStore = () => AbstractDB | null;
type SetCurrentActive = (store: AbstractDB) => void;

/**
 * 创建执行管理器
 * 根据配置决定使用普通模式还是 Worker 模式
 */
export function createExecManager(app: APP, executeDb: ExecuteDb) {
  const { config } = app;

  // 执行函数
  const execDB = <R = unknown>(type: collectionMethod, data: unknown[]) => {
    return executeDb.call(app, type, data, false) as Promise<ResultData<R>>;
  };

  const execWorker = <R = unknown>(type: collectionMethod, data: unknown[]) => {
    return executeDb.call(app, type, data, true) as Promise<ResultData<R>>;
  };

  // 根据模式选择执行函数
  let executeFn: <R = unknown>(
    type: collectionMethod,
    data: unknown[]
  ) => Promise<ResultData<R>>;

  if (config.model === UseModel.WORKER) {
    initWorker();
    executeFn = execWorker;
  } else {
    executeFn = execDB;
  }

  // 返回执行函数
  return function exec<R = unknown>(
    type: collectionMethod,
    ...args: unknown[]
  ): Promise<ResultData<R>> {
    return executeFn<R>(type, args);
  };
}

/**
 * 创建查询管理器 API
 */
export function createQueryManager(
  app: APP,
  executeDb: ExecuteDb,
  getActiveStore: GetActiveStore,
  setCurrentActive: SetCurrentActive
): API {
  const { storeType } = app;
  const exec = createExecManager(app, executeDb);

  // ========================================
  // 数据库操作函数
  // ========================================

  /**
   * 创建数据库（多签名重载）
   */
  async function createDB(
    options: DataBaseInfo
  ): Promise<ResultData<OpenDBSuccess>>;
  async function createDB(
    db: string,
    fieldInfo: TableDefine
  ): Promise<ResultData<OpenDBSuccess>>;
  async function createDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData<OpenDBSuccess>>;
  async function createDB(
    ...args: unknown[]
  ): Promise<ResultData<OpenDBSuccess>> {
    const options = normalizeDatabaseOptions(args);
    if (!options) {
      return promiseReject('Invalid parameters: database options required');
    }
    return exec<OpenDBSuccess>(SupportCapacity.CREATE_DB, options);
  }

  /**
   * 初始化数据库（多签名重载）
   */
  async function initDB(
    options: DataBaseInfo
  ): Promise<ResultData<OpenDBSuccess>>;
  async function initDB(
    db: string,
    fieldInfo: TableDefine
  ): Promise<ResultData<OpenDBSuccess>>;
  async function initDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData<OpenDBSuccess>>;
  async function initDB(
    ...args: unknown[]
  ): Promise<ResultData<OpenDBSuccess>> {
    const options = normalizeDatabaseOptions(args);
    if (!options) {
      return promiseReject('Invalid parameters: database options required');
    }
    return exec<OpenDBSuccess>(SupportCapacity.INIT_DB, options);
  }

  // ========================================
  // API 对象定义
  // ========================================

  const api: API = {
    // DDL 操作
    /**
     * 创建表
     * 注意：必须升级版本号，如果不传 version 则自动 +1
     */
    async createTable(
      table: Table,
      version?: number
    ): Promise<ResultData<TableMutationResult>> {
      return exec<TableMutationResult>(
        SupportCapacity.CREATE_TABLE,
        table,
        version
      );
    },

    /**
     * 删除表
     */
    async dropTable(
      tableName: string,
      version?: number
    ): Promise<ResultData<TableMutationResult>> {
      return exec<TableMutationResult>(
        SupportCapacity.DROP_TABLE,
        tableName,
        version
      );
    },

    /**
     * 修改表结构
     */
    async alterTable(
      table: AlterTable,
      version?: number
    ): Promise<ResultData<TableMutationResult>> {
      return exec<TableMutationResult>(
        SupportCapacity.ALTER_TABLE,
        table,
        version
      );
    },

    // DML/DQL 操作
    /**
     * 执行 SQL 语句
     * 注意：需要配合 @dswda/middle-parse-sql 中间件使用
     */
    async sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>> {
      return exec<SqlResult<R>>(SupportCapacity.SQL, sql);
    },

    /**
     * 查询数据
     */
    async select(
      options: QueryOptions | string
    ): Promise<ResultData<QueryResult>> {
      const normalizedOptions = normalizeSelectOptions(options);
      if (normalizedOptions.type === ReturnType.ERROR) {
        return promiseReject(
          normalizedOptions.message || normalizedOptions.data
        );
      }
      return exec<QueryResult>(SupportCapacity.SELECT, normalizedOptions.data);
    },

    /**
     * 插入数据
     */
    async insert(options: InsertType): Promise<ResultData<InsertResult>> {
      const normalizedOptions = normalizeInsertOptions(options);
      if (normalizedOptions.type === ReturnType.ERROR) {
        return promiseReject(
          normalizedOptions.message || normalizedOptions.data
        );
      }
      return exec<InsertResult>(SupportCapacity.INSERT, normalizedOptions.data);
    },

    /**
     * 更新数据
     */
    async update(options: UpdateType): Promise<ResultData<UpdateResult>> {
      const normalizedOptions = normalizeUpdateOptions(options);
      if (normalizedOptions.type === ReturnType.ERROR) {
        return promiseReject(
          normalizedOptions.message || normalizedOptions.data
        );
      }
      return exec<UpdateResult>(SupportCapacity.UPDATE, normalizedOptions.data);
    },

    /**
     * 删除数据
     */
    async del(options: DeleteType): Promise<ResultData<DeleteResult>> {
      const normalizedOptions = normalizeDeleteOptions(options);
      if (normalizedOptions.type === ReturnType.ERROR) {
        return promiseReject(
          normalizedOptions.message || normalizedOptions.data
        );
      }
      return exec<DeleteResult>(SupportCapacity.DELETE, normalizedOptions.data);
    },

    // 便捷方法
    /**
     * 获取表中所有数据
     */
    async get(tableName: string): Promise<ResultData<QueryResult>> {
      return this.select({ from: tableName });
    },

    /**
     * 向表中插入一条数据
     */
    async set(
      tableName: string,
      value: InsertTypeMeta
    ): Promise<ResultData<InsertResult>> {
      return this.insert({
        into: tableName,
        values: [value]
      });
    },

    // 数据库级操作
    createDB,
    initDB,

    async delDB(name: string): Promise<ResultData<DatabaseDeleteResult>> {
      return exec<DatabaseDeleteResult>(SupportCapacity.DEL_DB, name);
    },

    // 存储统计
    async useSize(): Promise<ResultData<StorageSizeResult>> {
      return exec<StorageSizeResult>(SupportCapacity.USE_SIZE);
    },

    async residueSize(): Promise<ResultData<StorageSizeResult>> {
      return exec<StorageSizeResult>(SupportCapacity.RESUDUE_SIZE);
    },

    // 存储管理
    /**
     * 获取所有注册的存储名称
     */
    storeNames() {
      return storeType.list();
    },

    /**
     * 获取当前存储名称
     */
    get currentStoreName() {
      const activeStore = getActiveStore();
      return activeStore?.name || '';
    },

    /**
     * 切换存储源
     * @param storeName 要切换到的存储名称
     * @returns 是否切换成功
     */
    switchOrigin(storeName: string): boolean {
      if (!storeName) {
        return false;
      }

      // 修复：如果存储不存在则返回 false
      if (!storeType.has(storeName)) {
        return false;
      }

      const store = storeType.get(storeName);
      if (!store) {
        return false;
      }

      setCurrentActive(store);
      return true;
    },

    // 方法检查
    existMethod(name: collectionMethod): boolean {
      return typeof this[name] === 'function';
    },

    isSupportMethod(name: collectionMethod): boolean {
      return typeof this[name] === 'function';
    },

    supportMethods() {
      return Object.keys(this).filter(
        key => typeof this[key as keyof API] === 'function'
      );
    },

    // 元数据
    name: 'execManager',
    accept: AcceptType.STORE
  };

  // 附加应用引用（用于内部访问）
  def(api, '__root', app);

  // 迭代处理（兼容性）
  objectIterator<AbstractDatabaseOptional>(api);

  return api;
}
