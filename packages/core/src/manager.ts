import { executeDb, activeStore, setCurrentActive } from '.';
import {
  UseModel,
  SupportCapacity,
  collectionMethod,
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
  TableDefine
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

export const createExecManager = (app: APP) => {
  const { config } = app;
  let executeFn: (
    type: collectionMethod,
    data: Array<any>
  ) => Promise<ResultData>;

  const execDB = (type: collectionMethod, data: Array<any>) => {
    return executeDb.call(app, type, data, false);
  };
  const execWorker = (type: collectionMethod, data: Array<any>) => {
    return executeDb.call(app, type, data, true);
  };
  switch (config.model) {
    case UseModel.WORKER:
      initWorker();
      executeFn = execWorker;
      break;
    case UseModel.NORMAL:
    default:
      executeFn = execDB;
      break;
  }
  return function exec(type: collectionMethod, ...reset: Array<any>) {
    return executeFn(type, reset);
  };
};

export const createQueryManager = (app: APP): API => {
  const { storeType } = app;
  const exec = createExecManager(app);
  async function createDB(options: DataBaseInfo): Promise<ResultData>;
  async function createDB(
    db: string,
    fieldInfo: TableDefine
  ): Promise<ResultData>;
  async function createDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData>;
  async function createDB(...args: Array<any>): Promise<ResultData> {
    const options = normalizeDatabaseOptions(args);
    if (!options) {
      return promiseReject('pInvalid parameters or non-existent from');
    }
    const result = await exec(SupportCapacity.CREATE_DB, options);
    return result;
  }

  async function initDB(options: DataBaseInfo): Promise<ResultData>;
  async function initDB(
    db: string,
    fieldInfo: TableDefine
  ): Promise<ResultData>;
  async function initDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData>;
  async function initDB(...args: Array<any>): Promise<ResultData> {
    const options = normalizeDatabaseOptions(args);
    if (!options) {
      return promiseReject('pInvalid parameters or non-existent from');
    }
    const result = await exec(SupportCapacity.INIT_DB, options);
    return result;
  }

  const api: API = {
    /**
     *新增store(增加store。 必须升级版本。 如果不传version，则从现在的version++)
     * @param table
     * @param version
     * @returns
     */
    async createTable(table: Table, version?: number) {
      return exec(SupportCapacity.CREATE_TABLE, table, version);
    },
    async dropTable(tableName: string, version?: number) {
      return exec(SupportCapacity.DROP_TABLE, tableName, version);
    },
    async alterTable(table: AlterTable, version?: number) {
      return exec(SupportCapacity.ALTER_TABLE, table, version);
    },
    async sql(sql: string) {
      // 仅当use @dswda/middle-parse-sql 时才可以正常执行
      return exec(SupportCapacity.SQL, sql);
    },
    async useSize() {
      return exec(SupportCapacity.USE_SIZE);
    },

    async residueSize() {
      return exec(SupportCapacity.RESUDUE_SIZE);
    },

    async delDB(name: string) {
      return exec(SupportCapacity.DEL_DB, name);
    },
    createDB,
    initDB,
    async select(options: QueryOptions | string) {
      const normalizeOptions = normalizeSelectOptions(options);
      if (normalizeOptions.type === ReturnType.ERROR) {
        return promiseReject(normalizeOptions.data);
      }
      return exec(SupportCapacity.SELECT, normalizeOptions.data);
    },

    async insert(options: InsertType) {
      const normalizeOptions = normalizeInsertOptions(options);
      if (normalizeOptions.type === ReturnType.ERROR) {
        return promiseReject(normalizeOptions.data);
      }
      return exec(SupportCapacity.INSERT, normalizeOptions.data);
    },

    async update(options: UpdateType) {
      const normalizeOptions = normalizeUpdateOptions(options);
      if (normalizeOptions.type === ReturnType.ERROR) {
        return promiseReject(normalizeOptions.data);
      }
      return exec(SupportCapacity.UPDATE, normalizeOptions.data);
    },

    async del(options: DeleteType) {
      const normalizeOptions = normalizeDeleteOptions(options);
      if (normalizeOptions.type === ReturnType.ERROR) {
        return promiseReject(normalizeOptions.data);
      }
      return exec(SupportCapacity.DELETE, normalizeOptions.data);
    },

    async get(name: string) {
      return this.select({ from: name });
    },

    async set(k: string, v: InsertTypeMeta) {
      return this.insert({
        into: k,
        values: [v]
      });
    },

    storeNames() {
      return storeType.list();
    },
    get currentStoreName() {
      return activeStore!.name;
    },

    // 切换store源
    switchOrigin(storeName: collectionMethod) {
      if (!storeName) return false;
      if (storeType.has(storeName)) {
        return false;
      }
      setCurrentActive(storeType.get(storeName)!);
      return true;
    },
    existMethod: function (name: collectionMethod): boolean {
      return !!this[name];
    },
    isSupportMethod: function (name: collectionMethod): boolean {
      return !!this[name];
    },
    suppoerMethods() {
      return Object.keys(this);
    },
    name: 'execManager',
    accept: AcceptType.STORE
  };
  def(api, '__root', app);
  objectIterator<AbstractDatabaseOptional>(api);
  return api;
};
