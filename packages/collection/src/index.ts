import {
  AbstractDB,
  AcceptType,
  AlterTable,
  DataBase,
  DeleteType,
  InsertType,
  queryOptions,
  Table,
  UpdateType
} from '@dswda/types';
import { ResultType } from './enum';
import { indexedDB, isString } from '@dswda/shared';
import { checkTableExist } from './help';
import { closeDB, createStore } from './defination/index';
import { resultCB } from './result';
import { errHandle } from './errHandle';
import { ResultDDLType, ResultDMLType, ResultDQLType } from './types/result';
import { select, insert, del, update } from './operation';
export let dbReq: IDBOpenDBRequest;
export let db: IDBDatabase;
export let resultCollect: ResultDDLType | ResultDMLType | ResultDQLType;
// store
export const name = 'indexeddb';

export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

class Collection extends AbstractDB {
  name = name;
  select(qry: queryOptions): Promise<any> {
    return select(qry as queryOptions);
  }

  insert(qry: InsertType): Promise<any> {
    return insert(qry);
  }

  update(qry: UpdateType): Promise<any> {
    return update(qry);
  }

  del(qry: DeleteType): Promise<any> {
    return del(qry);
  }

  accept: AcceptType = AcceptType.NORMAL;
  get(name: string): Promise<any> {
    throw new Error('Unsupported method');
  }

  set(k: string, v: any): Promise<any> {
    throw new Error('Unsupported method');
  }

  existMethod(name: string): boolean {
    throw new Error('Unsupported method');
  }

  /**
   * @param name
   * @param version
   * @param tables
   * @returns
   */
  openDb(name: string, version?: number, tables?: Array<Table>) {
    return resultCB(ResultType.DDL, callBackOptions => {
      const idbOpenRequest = (dbReq = indexedDB.open(name, version));
      idbOpenRequest.onsuccess = function () {
        db = idbOpenRequest.result;
      };
      idbOpenRequest.onupgradeneeded = function (event: IDBVersionChangeEvent) {
        const { result } = event.target as any;
        db = result;
        if (tables) {
          createStore(tables);
        }
      };
      idbOpenRequest.onerror = function (event) {
        callBackOptions.error(event);
      };
      idbOpenRequest.onblocked = function (event) {
        errHandle(event);
        callBackOptions.error();
      };
      idbOpenRequest.onsuccess = function () {
        callBackOptions.data.result = db = dbReq.result;
        callBackOptions.success();
      };
    });
  }

  useSize() {
    return resultCB(ResultType.DDL, async callBackOptions => {
      if (!supportEstimate) {
        callBackOptions.error(
          'The current browser does not support storage statistics'
        );
        return;
      }
      const { usage } = await navigator.storage.estimate();
      const usageInMB = (usage! / (1024 * 1024)).toFixed(2);
      callBackOptions.data.result = [usageInMB];
      callBackOptions.success();
    });
  }

  residueSize() {
    return resultCB(ResultType.DDL, async callBackOptions => {
      if (!supportEstimate) {
        callBackOptions.error(
          'The current browser does not support storage statistics'
        );
        return;
      }
      const { usage, quota } = await navigator.storage.estimate();
      const remainingInMB = ((quota! - usage!) / (1024 * 1024)).toFixed(2);
      callBackOptions.data.result = [remainingInMB];
      callBackOptions.success();
    });
  }

  delDB(name: string) {
    return resultCB(ResultType.DDL, callBackOptions => {
      const delResult = indexedDB.deleteDatabase(name);
      delResult.onerror = function (event) {
        callBackOptions.error(event);
      };
      delResult.onsuccess = function () {
        callBackOptions.success();
      };
    });
  }

  /**
   * @param options
   * @returns
   */
  initDB(options: DataBase) {
    return resultCB(ResultType.DDL, callBackOptions => {
      // 如果当前有连接，则强制关闭
      if (this.isConn()) closeDB();
      if (!options) return false;
      const { dname, tables, version } = options;
      if (!tables) {
        this.openDb(dname, version).then(res =>
          callBackOptions.success(res.result.name)
        );
      }
      const tb = checkTableExist(tables);
      if (tb) {
        this.openDb(dname, version, tb).then(res =>
          callBackOptions.success(res.result.name)
        );
        return;
      }
      callBackOptions.success();
    });
  }

  createDB(options: DataBase) {
    // todo...有问题。 见问题1
    return this.initDB(options);
  }

  dropDB(dbName: string) {
    return true;
  }

  createTable(table: Table) {
    return true;
  }

  dropTable(tableName: string) {
    return true;
  }

  alterTable(table: AlterTable) {
    return true;
  }

  isSupportMethod(methodName: string): boolean {
    if (!methodName || !isString(methodName)) return false;
    return this.suppoerMethods().indexOf(methodName) > -1;
  }

  suppoerMethods(): Array<string> {
    return ['select', 'insert', 'update', 'del', 'initDB'];
  }

  isConn() {
    return !!db;
  }
}

export { Collection };

let active: Collection | null = null;
function Create(): AbstractDB {
  if (active) {
    return active;
  }
  active = new Collection();
  return active;
}
export default Create();

export * from './dcl';
export * from './defination';
export { CommonConfig } from './errHandle';
export * from './operation';
