import {
  qryManagerInstance,
  OperationType,
  activeStore,
  UseModel,
  processNormal,
  processWorker
} from '.';
import { def, proto } from '@webdb/shared';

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
      const aa = optionLogic(OperationType.USE_SIZE, app);
      aa.then((data: any) => {
        console.log('``11111', data);
      });
      // @ts-ignore
      window.aaa = aa;
      console.log('aaa', aa);
      // return def(result, 'app', this);
    },
    async unuseSize() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async isExistDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async dbList() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    // ddl
    async delDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async createDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async updateDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    initDb(qry: any) {
      const result = optionLogic(OperationType.INIT_DB, qry);
      // const result: Array<any> = [];
      console.log('lxh--result::----:', result);
      // return def(result, 'app', this);
      return result;
    },
    async openDb() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    // dql
    async select() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    // dml
    async insert() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async update() {
      const result: Array<any> = [];
      return def(result, 'app', this);
    },
    async delete() {
      const result: Array<any> = [];
      return def(result, 'app', this);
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
