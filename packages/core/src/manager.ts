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
  activeDB,
  AbstractDatabaseOptional,
  ACCEPT_TYPE
} from '.';
import { def, MiddleContext, promiseReject } from '@webdb/shared';
import {
  normalizeUpdate,
  normalizeDelete,
  normalizeInsert,
  normalizeSelectOptions
} from './help';
import { ParameterReturnType, collectionMethodNames } from './common/enum';
import { goTransformSQL, SQLResponse } from './transform/transform';
import { TransformSQLOption } from './common/type';
import { APP } from './constructor';

import {
  InsertType,
  queryOptions,
  UpdateType,
  DeleteType
} from '@webdb/collection';

export const createOptionLogic = (app: APP) => {
  const { config } = app;
  let executeFn: <T>(
    type: collectionMethodNames,
    data: T
  ) => Promise<MiddleContext>;

  const processNormal = <T>(type: collectionMethodNames, data: T) => {
    // 直接执行db
    return executeDb.call(app._context, type, data, false);
  };
  const processWorker = <T>(type: collectionMethodNames, data: T) => {
    // initWorker() 初始化worker然后再执行db
    return executeDb.call(app._context, type, data, true);
  };
  switch (config.model) {
    case UseModel.WORKER:
      executeFn = processWorker;
      break;
    case UseModel.NORMAL:
    case UseModel.AUTO:
    default:
      executeFn = processNormal;
      break;
  }
  return function optionLogic<T>(type: collectionMethodNames, data?: T) {
    return executeFn<T>(type, data!);
  };
};
export const createQueryManager = (app: APP): AbstractDatabaseOptional => {
  const optionLogic = createOptionLogic(app);
  const qryManager: AbstractDatabaseOptional = {
    name: 'execManager',
    accept: ACCEPT_TYPE.NORMAL,
    suppoerMethods() {
      return Object.keys(this);
    },
    async sql(sql: string) {
      // 当前只支持crud，后续持续开发
      return optionLogic(SupportCapacity.SQL, sql);
    },
    async useSize() {
      return optionLogic(SupportCapacity.USE_SIZE);
    },

    async residueSize() {
      return optionLogic(SupportCapacity.RESUDUE_SIZE);
    },
    async updateDb(qry: any) {
      return optionLogic(SupportCapacity.UPDATE_DB, qry);
    },

    async delDb(name: string) {
      return optionLogic(SupportCapacity.DEL_DB, name);
    },
    async createDB(qry: any) {
      const result = await optionLogic(SupportCapacity.CREATE_DB, qry);
      return result;
    },
    async openDb(name: string, version: number) {
      return optionLogic(SupportCapacity.OPEN_DB, { name, version });
    },

    async initDB(qry: DataBase) {
      const result = await optionLogic(SupportCapacity.INIT_DB, qry);
      return result;
    },

    async select(qry: queryOptions | string) {
      const parmObj = normalizeSelectOptions(qry);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SupportCapacity.SELECT, parmObj.data);
    },

    async insert(qry: InsertType) {
      const parmObj = normalizeInsert(qry);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SupportCapacity.INSERT, parmObj.data);
    },

    async update(qry: UpdateType) {
      const parmObj = normalizeUpdate(qry);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SupportCapacity.UPDATE, parmObj.data);
    },

    async del(qry: DeleteType) {
      const parmObj = normalizeDelete(qry);
      if (parmObj.type === ParameterReturnType.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SupportCapacity.DELETE, parmObj.data);
    },

    async get(name: string) {
      return optionLogic(SupportCapacity.GET, name);
    },

    async set(k: string, v: any) {
      return optionLogic(SupportCapacity.SET, { k, v });
    },

    toSql(parm: TransformSQLOption): SQLResponse {
      return goTransformSQL(parm);
    },
    storeNames() {
      return storeCollectionKeys;
    },
    get currentStoreName() {
      return activeStore!.name;
    },
    get activeDB() {
      return activeDB;
    },
    version() {
      return version;
    },
    // 切换store源
    switchOrigin(storeName: collectionMethodNames) {
      // if (!storeName) return { type: -1, message: 'storename Can be empty' };
      if (!storeName) return false;
      if (storeCollectionKeys.indexOf(storeName) < 0) {
        // return { type: -1, message: 'store no exist' };
        return false;
      }
      setCurrentActive(storeCollection.get(storeName)!);
      // return { type: 0, result: qryManager };
      return true;
    },
    existMethod: function (name: collectionMethodNames): boolean {
      return !!this[name];
    },
    isSupportMethod: function (name: collectionMethodNames): boolean {
      return !!this[name];
    }
  };
  def(qryManager, '_app', app);
  return qryManager;
};
