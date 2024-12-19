import { executeDb, activeStore, setCurrentActive, version } from '.';
import {
  UseModel,
  SupportCapacity,
  collectionMethodNames,
  AbstractDatabaseOptional,
  DataBase,
  UpdateType,
  InsertType,
  queryOptions,
  AcceptType,
  DeleteType,
  InsertTypeMeta,
  API,
  Table,
  AlterTable
} from '@dswda/types';

import {
  def,
  initWorker,
  MiddleContext,
  objectIterator,
  promiseReject
} from '@dswda/shared';
import {
  normalizeUpdateOptions,
  normalizeDeleteOptions,
  normalizeInsertOptions,
  normalizeSelectOptions
} from './help';
import { ParameterReturnType } from './common/enum';
import { APP } from './constructor';

export const createExecManager = (app: APP) => {
  const { config } = app;
  let executeFn: <T>(
    type: collectionMethodNames,
    data: Array<any>
  ) => Promise<MiddleContext>;

  const execDB = <T extends Array<any>>(
    type: collectionMethodNames,
    data: T
  ) => {
    return executeDb.call(app._context, type, data, false);
  };
  const execWorker = <T extends Array<any>>(
    type: collectionMethodNames,
    data: T
  ) => {
    return executeDb.call(app._context, type, data, true);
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
  return function exec<T = any>(
    type: collectionMethodNames,
    ...resetParam: Array<any>
  ) {
    return executeFn<T>(type, resetParam);
  };
};

export const createQueryManager = (app: APP): AbstractDatabaseOptional => {
  const { storeType } = app;
  const exec = createExecManager(app);
  const api: API = {
    name: 'execManager',
    accept: AcceptType.NORMAL,
    suppoerMethods() {
      return Object.keys(this);
    },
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
    async updateDb(options: any) {
      return exec(SupportCapacity.UPDATE_DB, options);
    },

    async delDB(name: string) {
      return exec(SupportCapacity.DEL_DB, name);
    },
    async createDB(options: DataBase) {
      const result = await exec(SupportCapacity.CREATE_DB, options);
      return result;
    },
    // async openDb(name: string, version: number) {
    //   return exec(SupportCapacity.OPEN_DB, { name, version });
    // },

    async initDB(options: DataBase) {
      const result = await exec(SupportCapacity.INIT_DB, options);
      return result;
    },

    async select(options: queryOptions | string) {
      const parmObj = normalizeSelectOptions(options);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return exec(SupportCapacity.SELECT, parmObj.data);
    },

    async insert(options: InsertType) {
      const parmObj = normalizeInsertOptions(options);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return exec(SupportCapacity.INSERT, parmObj.data);
    },

    async update(options: UpdateType) {
      const parmObj = normalizeUpdateOptions(options);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return exec(SupportCapacity.UPDATE, parmObj.data);
    },

    async del(options: DeleteType) {
      const parmObj = normalizeDeleteOptions(options);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return exec(SupportCapacity.DELETE, parmObj.data);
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

    version() {
      return version;
    },
    // 切换store源
    switchOrigin(storeName: collectionMethodNames) {
      if (!storeName) return false;
      if (storeType.has(storeName)) {
        return false;
      }
      setCurrentActive(storeType.get(storeName)!);
      return true;
    },
    existMethod: function (name: collectionMethodNames): boolean {
      return !!this[name];
    },
    isSupportMethod: function (name: collectionMethodNames): boolean {
      return !!this[name];
    }
  };
  def(api, '__root', app);
  objectIterator<AbstractDatabaseOptional>(api);
  return api;
};
