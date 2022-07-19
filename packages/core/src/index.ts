import { def, proto } from '@webdb/shared';
import { createDbApi, DataBase } from './constructor';
import { createMiddleware } from './utils';
import { initWorker } from './normal';
import { executeProxyHandle } from './executeProxyHandle';
export const version = __VERSION__;

export enum ModelType {
  WORKER = 1,
  NORMAL = 2,
  AUTO = 3 // TODO...
}
export interface qryManagerInstance {
  [key: string]: any;
}
function createExecuteManager(app: any) {
  const qryManager: qryManagerInstance = (app.exeManager = {
    _qryApp: app,
    // common
    async useSize() {
      const result: Array<any> = [];
      return def(result, 'app', this);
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
      initWorker();
      return def(proto(result), 'app', this);
    }
  });
  const executeProxy = new Proxy(qryManager, executeProxyHandle);
  // const init = () => {};
  return executeProxy;
}
// abstract class ddl {}
export const createDb = (dBase: DataBase): any => {
  const app = createDbApi(dBase);
  app.exec = () => {
    createMiddleware(app);
    const exeManager = createExecuteManager(app);
    return exeManager;
  };
  return app;
};

//

/* webdb类:{
//     1. 整体大小 size
//     2. 已使用大小   useSize
//     3. 未使用大小
//     4. 操作方法...f1(
//         1. dbs列表
//         2. db是否存在
//         3. 删除已有db
//         4. 创建db
//         5. 修改db
//         6. 打开db
//         7. 等等等等。。。。

//     ).
       5. 有一个公共设置属性  staticCollection {
             1. 是否选择底层的存储类型   比如：  indexDb,localstorerage ,自己设置的插件存储方式等等. 默认是  indexDb > localstorage > 自己加进去的插件(按照优先级来加载判断)
             2。 是否使用worker，默认不使用，或者可以选择自动 ，如果选择自动，则可以配置条件，在什么条件下去使用worker
             3. 可以选择查询类型，比如，强制使用sql查询，或者直接使用方法去查询。默认是
       }

       6. 给定当前所使用的存储类型是什么，比如当前使用的是indexDb的存储方式
       7.
// }

*/

// let db;
//  db =  webdb.createDb('创建db')   //如果db存在，则返回已经存在的db。如果要修改已经存在的db，可以使用 modifyDb，或者先删除db，然后再创建
//  db = webdb.modifyDb('修改db')   //修改已有db
//  db = dropDb('db名称')   //删除已有db

/*  tips： 返回的db是一个代理方法，不能直接修改现有属性，必须通过方法去执行。
// 其中包括属性  {
    1.  tables:  表的列表
    2. db名称
    3.
}

*/
