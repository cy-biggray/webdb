import { qryManagerInstance, SUPPORT_CAPACITY, UseModel, executeDb } from '.';
import { def, isObject, promise, proto } from '@webdb/shared';
import Sql from './sql/sqlite';
import { validSelectParam } from './help';
const sqlParse = new Sql();

export type InsertTypeMeta = {
  age?: number;
  id?: number;
  name?: string;
};

export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};

export const createOptionLogic = (app: Record<string, object>) => {
  const { config } = app;
  let executeFn: any;

  const processNormal = (type: SUPPORT_CAPACITY, data: any) => {
    // 直接执行db
    return executeDb(type, data);
  };
  const processWorker = (type: SUPPORT_CAPACITY, data: any) => {
    // initWorker() 初始化worker然后再执行db
    // todo...  1. 做请求队列管理  2. 加锁
    return executeDb(type, data);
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
  const qryManager: qryManagerInstance = (app.qryManager = {
    _qryApp: app,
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

    async initDb(qry: any) {
      const result = optionLogic(SUPPORT_CAPACITY.INIT_DB, qry);
      return result;
    },

    async createDb(qry: any) {
      const result = optionLogic(SUPPORT_CAPACITY.CREATE_DB, qry);
      return result;
    },

    async openDb(name: string, version: number | undefined) {
      return optionLogic(SUPPORT_CAPACITY.OPEN_DB, { name, version });
    },

    async select(qry: any) {
      const parm = validSelectParam(qry);
      return optionLogic(SUPPORT_CAPACITY.SELECT, qry);
    },

    async insert(parm: InsertType) {
      return optionLogic(SUPPORT_CAPACITY.INSERT, parm);
    },

    async update(qry: any) {
      return optionLogic(SUPPORT_CAPACITY.UPDATE, qry);
    },

    async delete(qry: any) {
      return optionLogic(SUPPORT_CAPACITY.DELETE, qry);
    },

    async qry() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },

    async get(name: string) {
      return optionLogic(SUPPORT_CAPACITY.GET, { name });
    },

    async set(k: string, v: any) {
      return optionLogic(SUPPORT_CAPACITY.SET, { k, v });
    },
    async sql(sql: string) {
      // 当前只支持crud，后续持续开发
      const { type, data } = sqlParse.parse(sql);
      if (!type || !data || !isObject(data)) return promise(res => res!());
      return optionLogic(type, data);
    }
  });
  return qryManager;
};
