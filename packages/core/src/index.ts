import { def, proto, LRU, arrayIsExistItem } from '@webdb/shared';
import { createDbApi, DataBase, StoreMeta } from './constructor';
import { createMiddleware } from './utils';
// import { initWorker } from './normal';
import { executeProxyHandle } from './executeProxyHandle';
import { OperationType, UseModel } from './enum';
import WebWorker from 'web-worker:./worker.ts';
import { registerBuiltInStore, DEFAULT_STORE } from './builtInStore';

let worker: Worker;

export const storeCollection: Map<string, object> = new Map();
export const storeCollectionKeys: Array<any> = [];

export * from './enum';
export const version = __VERSION__;
export let avtiveStore: object | string | null = null;
// todo... 4
export const stageDb = new LRU(4);

export interface qryManagerInstance {
  [key: string]: any;
}
function initWorker(app: Record<string, object>) {
  worker = new WebWorker();
  app.worker = worker;
  return function createWorkerCtx() {
    // worker.onmessage = function (e) {};
    const workerCtx = {
      send(data: any) {
        worker.postMessage(data);
        // return
      },
      clear() {
        worker.terminate();
      }
    };
    return workerCtx;
  };
}

function createStoreInstance(app: Record<string, object>) {
  const { storeType, config } = app;
  console.log(
    'lxh---config:::',
    config,
    storeType,
    Object.prototype.toString.call(storeType)
  );
  const index = storeCollectionKeys.indexOf(storeType);
  const storeInstace = (app.active = {
    active:
      index > -1
        ? // @ts-ignore
          storeCollection.get(storeType)
        : storeCollection.get(DEFAULT_STORE)
    // _app: app
  });

  return storeInstace;
}

export const registerStore = (app: Record<string, object>) => {
  const { _context, storeType } = app;
  // @ts-ignore
  const { storePlugins, config } = _context;
  // 加载顺序要保证内置store优先进入，放置注册的store重名
  registerBuiltInStore();
  storePlugins.forEach((value: StoreMeta, key: string) => {
    if (!arrayIsExistItem(storeCollectionKeys, key)) {
      storeCollection.set(key, value.instance);
      storeCollectionKeys.push(key);
    }
  });
  app.storeKeys = storeCollectionKeys;
  const activeInstance = createStoreInstance(app);
  console.log(
    'lxh---storeCollection::::',
    storeType,
    config,
    storeCollection,
    storeCollectionKeys,
    app.config,
    app
  );
  return activeInstance;
};

export const executeDb = (type: OperationType, data: any) => {
  console.log(type, data);
};

export const processWorker = (type: OperationType, data: any) => {
  console.log('ff', type, data);
  // initWorker() 初始化worker然后再执行db
};

export const processNormal = (type: OperationType, data: any) => {
  console.log('ff', type, data, avtiveStore);
  console.log('999999999999', avtiveStore);
  // 直接执行db
  executeDb(type, data);
};

export const setCurrentActive = (db: object | any) => {
  avtiveStore = db;
};
export const addStageInstance = (db: any) => {
  stageDb.put(db.type, db);
};
export const cleanActiveDb = () => {
  avtiveStore = null;
};

export const createOptionLogic = (app: Record<string, object>) => {
  return function optionLogin(type: OperationType, data?: any) {
    const { config } = app;
    // @ts-ignore
    console.log('lxh---config', config, config.model);
    // @ts-ignore
    switch (config.model) {
      case UseModel.WORKER:
        break;
      case UseModel.NORMAL:
        processNormal(type, data);
        break;
      case UseModel.AUTO:
        break;
      default:
        break;
    }
    return type;
  };
};

function createQryManager(app: Record<string, object>) {
  const optionLogic = createOptionLogic(app);
  const qryManager: qryManagerInstance = (app.exeManager = {
    _qryApp: app,
    // common
    async useSize() {
      const size = optionLogic(OperationType.USE_SIZE, app);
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
    initDb() {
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
      return def(proto(result), 'app', this);
    }
  });
  return qryManager;
}

function processDbLogic(qryManager: qryManagerInstance) {
  return qryManager;
}
function createExecuteManager(app: Record<string, object>) {
  const activeInstance = registerStore(app);
  const qryManager = createQryManager(app);
  addStageInstance(activeInstance);
  setCurrentActive(activeInstance);
  // const executeProxy = new Proxy(qryManager, executeProxyHandle);
  // return executeProxy;
  // return processDbLogic(qryManager);
  return qryManager;
}
export const createDb = (dBase: DataBase): Record<string, object> => {
  const app = createDbApi(dBase);
  createMiddleware(app);
  app.exec = () => {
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
