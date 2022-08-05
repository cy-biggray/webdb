import {
  qryManagerInstance,
  OperationType,
  activeStore,
  UseModel,
  processNormal,
  processWorker
} from '.';
import { def, proto } from '@webdb/shared';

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
  // @ts-ignore
  switch (config.model) {
    case UseModel.WORKER:
      executeFn = processWorker;
      break;
    case UseModel.NORMAL:
      executeFn = processNormal;
      break;
    case UseModel.AUTO:
      executeFn = processNormal;
      break;
    default:
      executeFn = processNormal;
      break;
  }
  return function optionLogin(type: OperationType, data?: any) {
    return executeFn(type, data);
  };
};
export const createQryManager = (app: Record<string, object>) => {
  const optionLogic = createOptionLogic(app);
  const qryManager: qryManagerInstance = (app.qryManager = {
    _qryApp: app,
    // common
    async useSize() {
      return optionLogic(OperationType.USE_SIZE);
    },
    async residueSize() {
      return optionLogic(OperationType.RESUDUE_SIZE);
    },
    // todo...index no exist fn
    async isExistDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    // todo...index no exist fn
    async dbList() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    // ddl
    async delDb(name: string) {
      return optionLogic(OperationType.DEL_DB, name);
    },

    async updateDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    initDb(qry: any) {
      const result = optionLogic(OperationType.INIT_DB, qry);
      return result;
    },
    async createDb(qry: any) {
      const result = optionLogic(OperationType.CREATE_DB, qry);
      return result;
    },
    async openDb(name: string, version: number | undefined) {
      return optionLogic(OperationType.OPEN_DB, { name, version });
    },
    // dql 暂时使用any
    async select(qry: any) {
      return optionLogic(OperationType.SELECT, qry);
    },
    // dml
    async insert(parm: InsertType) {
      parm = { into: 'tb1', values: [{ age: 1, id: 1, name: '章三11166' }] };
      return optionLogic(OperationType.INSERT, parm);
    },
    async update() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async delete(qry: any) {
      return optionLogic(OperationType.DELETE, qry);
    },
    // dcl....(todo...)
    // todo...

    // collect fn
    async qry() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async get() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async set() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    // sql
    async sql(sql: string) {
      const result: object = {};
      return def(proto(result), 'app', this);
    }
  });
  return qryManager;
};
