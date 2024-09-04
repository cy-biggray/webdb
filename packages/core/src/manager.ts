import {
  SupportCapacity,
  UseModel,
  executeDb,
  DataBase,
  activeStore,
  storeCollectionKeys,
  setCurrentActive,
  version,
  storeCollection,
  AbstractDatabaseOptional,
  AcceptType
} from '.';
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
import { ParameterReturnType, collectionMethodNames } from './common/enum';
import { APP } from './constructor';

import {
  InsertType,
  queryOptions,
  UpdateType,
  DeleteType
} from '@dswda/collection';

export const createExecManager = (app: APP) => {
  const { config } = app;
  let executeFn: <T>(
    type: collectionMethodNames,
    data: T
  ) => Promise<MiddleContext>;

  const execDB = <T>(type: collectionMethodNames, data: T) => {
    return executeDb.call(app._context, type, data, false);
  };
  const execWorker = <T>(type: collectionMethodNames, data: T) => {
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
  return function exec<T>(type: collectionMethodNames, data?: T) {
    return executeFn<T>(type, data!);
  };
};
export const createQueryManager = (app: APP): AbstractDatabaseOptional => {
  const exec = createExecManager(app);
  const api: AbstractDatabaseOptional = {
    name: 'execManager',
    accept: AcceptType.NORMAL,
    suppoerMethods() {
      return Object.keys(this);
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

    async delDb(name: string) {
      return exec(SupportCapacity.DEL_DB, name);
    },
    async createDB(options: DataBase) {
      const result = await exec(SupportCapacity.CREATE_DB, options);
      return result;
    },
    async openDb(name: string, version: number) {
      return exec(SupportCapacity.OPEN_DB, { name, version });
    },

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
      return exec(SupportCapacity.GET, name);
    },

    async set(k: string, v: any) {
      // 暂时不支持 get/set 操作
      return exec(SupportCapacity.SET, { k, v });
    },

    storeNames() {
      return storeCollectionKeys;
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
      if (storeCollectionKeys.indexOf(storeName) < 0) {
        return false;
      }
      setCurrentActive(storeCollection.get(storeName)!);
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
