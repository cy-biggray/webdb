import {
  qryManagerInstance,
  SUPPORT_CAPACITY,
  UseModel,
  executeDb,
  DataBase,
  activeStore,
  storeCollectionKeys,
  setCurrentActive,
  version,
  DB,
  storeCollection,
  activeDB
} from '.';
import { def, promiseReject } from '@webdb/shared';
import Sql from './sql/sqlite';
import {
  normalizeSelect,
  normalizeUpdate,
  normalizeDelete,
  normalizeInsert
} from './help';
import { VALID_RETURN_TYPE } from './common/enum';
import { InsertType, SelectType, UpdateType, DeleteType } from './common/valid';
import { goTransformSQL, TO_SQL_CB } from './transform/transform';
import { TO_SQL } from './common/type';

export const sqlParse = new Sql();

export const createOptionLogic = (app: Record<string, object>) => {
  const { config } = app;
  let executeFn: any;

  const processNormal = (type: SUPPORT_CAPACITY, data: any) => {
    // 直接执行db
    return executeDb.call(app._context, type, data);
  };
  const processWorker = (type: SUPPORT_CAPACITY, data: any) => {
    // initWorker() 初始化worker然后再执行db
    return executeDb.call(app._context, type, data);
  };
  // @ts-ignore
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
  return function optionLogic(type: SUPPORT_CAPACITY, data?: any) {
    return executeFn(type, data);
  };
};
export const createQryManager = (app: Record<string, object>) => {
  const optionLogic = createOptionLogic(app);
  const qryManager: qryManagerInstance = {
    _globalConfig: app.config,
    async useSize() {
      return optionLogic(SUPPORT_CAPACITY.USE_SIZE);
    },

    async residueSize() {
      return optionLogic(SUPPORT_CAPACITY.RESUDUE_SIZE);
    },

    async isExistDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },

    async dbList() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },

    async delDb(name: string) {
      return optionLogic(SUPPORT_CAPACITY.DEL_DB, name);
    },

    async updateDb(qry: any) {
      return optionLogic(SUPPORT_CAPACITY.UPDATE_DB, qry);
    },

    async initDb(qry: DataBase) {
      // const sql = gotransformSQL({ type: 'initDb', parm: qry });
      const result = await optionLogic(SUPPORT_CAPACITY.INIT_DB, qry);
      return result;
    },

    async createDb(qry: any) {
      const result = await optionLogic(SUPPORT_CAPACITY.CREATE_DB, qry);
      return result;
    },

    async openDb(name: string, version: number | undefined) {
      return optionLogic(SUPPORT_CAPACITY.OPEN_DB, { name, version });
    },

    async select(qry: SelectType | string) {
      const parmObj = normalizeSelect(qry);
      if (parmObj.type === VALID_RETURN_TYPE.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SUPPORT_CAPACITY.SELECT, parmObj.data);
    },

    async insert(qry: InsertType) {
      const parmObj = normalizeInsert(qry);
      if (parmObj.type === VALID_RETURN_TYPE.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SUPPORT_CAPACITY.INSERT, parmObj.data);
    },

    async update(qry: UpdateType) {
      const parmObj = normalizeUpdate(qry);
      if (parmObj.type === VALID_RETURN_TYPE.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SUPPORT_CAPACITY.UPDATE, parmObj.data);
    },

    async delete(qry: DeleteType) {
      const parmObj = normalizeDelete(qry);
      if (parmObj.type === VALID_RETURN_TYPE.ERR) {
        return promiseReject(parmObj.data);
      }
      return optionLogic(SUPPORT_CAPACITY.DELETE, parmObj.data);
    },
    // async qry() {
    //   const result: Array<any> = [];
    //   return def(result, 'app', this);
    // },
    async get(name: string) {
      return optionLogic(SUPPORT_CAPACITY.GET, name);
    },

    async set(k: string, v: any) {
      return optionLogic(SUPPORT_CAPACITY.SET, { k, v });
    },
    async sql(sql: string) {
      // 当前只支持crud，后续持续开发
      // const { type, data } = sqlParse.parse(sql);
      // if (!type || !data || !isObject(data)) return promise(res => res!());
      // return optionLogic(type, data);
      return optionLogic(SUPPORT_CAPACITY.SQL, sql);
    },
    toSql(parm: TO_SQL): TO_SQL_CB {
      return goTransformSQL(parm);
    },
    storeNames() {
      return storeCollectionKeys;
    },
    get currentStoreName() {
      return (activeStore! as DB).name;
    },
    get activeDB(){
      return activeDB
    },
    version() {
      return version;
    },
    // 切换store源
    switchOrigin(storeName: string) {
      if (!storeName) return { type: -1, message: 'storename Can be empty' };
      if (storeCollectionKeys.indexOf(storeName) < 0) {
        return { type: -1, message: 'store no exist' };
      }
      setCurrentActive(storeCollection.get(storeName));
      return { type: 0, result: qryManager };
    }
  };
  def(qryManager, '_app', app);
  return qryManager;
};
