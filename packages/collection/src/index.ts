import {
  AbstractDB,
  AcceptType,
  AlterTable,
  AlterTableType,
  ChangeStructureType,
  DataBase,
  DeleteType,
  InsertType,
  OpenDBSource,
  queryOptions,
  Table,
  TableFieldMeta,
  UpdateType
} from '@dswda/types';
import { ResultType } from './enum';
import { defineListener, indexedDB, isString } from '@dswda/shared';
import DataManager, {
  isInnerType,
  innerDatabase,
  setInnerDB,
  UpdateStructureAction,
  updateStructure
} from './DataManager';
import {
  addFields,
  createStore,
  delIndex,
  onlyOpenStore
} from './defination/index';
import { resultCB } from './result';
import { errHandle } from './errHandle';
import { ResultDDLType, ResultDMLType, ResultDQLType } from './types/result';
import { select, insert, del, update } from './operation';

export let dbReq: IDBOpenDBRequest;
export let resultCollect: ResultDDLType | ResultDMLType | ResultDQLType;
// store
export const name = 'indexeddb';

export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

enum WaitUpgrade {
  NONE = 1 << 1,
  WAIT = 1 << 2,
  DONE = 1 << 3
}

export type OpenDatabase = {
  upgrade: boolean;
  result: any;
};

function changeStructureForInit(tables: DOMStringList, source: Array<Table>) {
  if (!tables || !tables.length) {
    createStore(source);
    return true;
  }
  // todo...数据结构不一致时
}

function changeStructureForDropTable(tableName: string) {
  DataManager.delStore(tableName);
}

// alter structure data base
function changeStructureForAlter(
  db: IDBDatabase,
  tables: DOMStringList,
  source: AlterTable
) {
  if (!tables || !tables.length) {
    // 没有table 不需要修改
    return true;
  }
  const { name, actions } = source;
  if (tables.contains(name)) {
    // 每次仅且修改一个table
    return false;
  }
  if (!actions || !actions.length) return true;

  for (let index = 0; index < actions.length; index++) {
    const { action, field } = actions[index];
    if (!validAction(action)) continue;
    oprationAction(db, action, field, name);
  }
}

function changeStructure<S = Array<Table>>(
  event: IDBVersionChangeEvent,
  structure: OpenDBSource<S> | undefined
) {
  if (!structure) {
    return true;
  }
  if (!event) {
    return false;
  }
  const { transaction, result } = event.target as IDBOpenDBRequest;
  if (!transaction) {
    return false;
  }
  DataManager.setTransaction(transaction);
  if (result) {
    DataManager.setDB(result);
  }
  const tables: DOMStringList = transaction.objectStoreNames;
  const { type, source } = structure;
  switch (type) {
    case ChangeStructureType.INIT:
      changeStructureForInit(tables, source as Array<Table>);
      break;
    case ChangeStructureType.ALTER:
      changeStructureForAlter(result, tables, source as AlterTable);
      break;
    case ChangeStructureType.DROP_TABLE:
      changeStructureForDropTable(source as string);
      break;
    case ChangeStructureType.INNER:
      // Inner 理论上只有第一次add， 不会 alter | drop | modify
      changeStructureForInit(tables, source as Array<Table>);
      break;
    default:
      break;
  }
}

function oprationAction(
  db: IDBDatabase,
  action: AlterTableType,
  field: TableFieldMeta,
  tableName: string
) {
  const store = onlyOpenStore(db, tableName);
  switch (action) {
    case AlterTableType.ADD:
      addFields(store, [field]);
      break;
    case AlterTableType.DROP:
      // todo...判断column是否存在
      delIndex(store, field.name);
  }
}

function validAction(action: AlterTableType) {
  //  1. indexeddb只能add和drop
  //  2. 如果需要其他alter的话，需要后期复杂的操作(导出数据->drop table->add table->导入数据（还需要考虑结构不一致时，数据的兼容性。））)。
  //  第二个问题时，希望开发者自己根据结构的变动去主动改变。可以更加灵活的去设定数据的有效性
  if (!action) return false;
  return action === AlterTableType.ADD || action === AlterTableType.DROP;
}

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

  async openDbs(list: Array<Parameters<typeof this.openDb>>) {
    const results = [];
    for (let index = 0; index < list.length; index++) {
      const param = list[index];
      const result = await this.openDb(...param);
      results.push(result);
    }
    return results;
  }

  /**
   * @param name
   * @param version
   * @param tables
   * @returns
   */
  openDb<S>(name: string, version?: number, source?: OpenDBSource<S>) {
    const doneOptions = {
      WaitUpgrade: WaitUpgrade.NONE,
      done: false
    };
    return resultCB(ResultType.DDL, callBackOptions => {
      const idbOpenRequest = (dbReq = indexedDB.open(name, version));
      defineListener(doneOptions, 'WaitUpgrade', WaitUpgrade.NONE, {
        set(value) {
          if (value & WaitUpgrade.DONE && doneOptions.done) {
            done();
          }
        }
      });

      function done() {
        callBackOptions.success({
          upgrade: !!(doneOptions.WaitUpgrade & WaitUpgrade.DONE),
          result: { database: name }
        });
      }
      idbOpenRequest.onsuccess = function () {
        if (!source) return false;
        if (!isInnerType(source.type)) {
          DataManager.setDB(idbOpenRequest.result);
        } else {
          setInnerDB(idbOpenRequest.result);
        }
      };
      idbOpenRequest.onupgradeneeded = function (event: IDBVersionChangeEvent) {
        doneOptions.WaitUpgrade |= WaitUpgrade.WAIT;
        if (isInnerType(source?.type)) {
          setInnerDB(idbOpenRequest.result);
        }
        changeStructure(event, source);
        doneOptions.WaitUpgrade |= WaitUpgrade.DONE;

        return true;
      };
      idbOpenRequest.onerror = function (event: Event) {
        callBackOptions.error(event);
      };
      idbOpenRequest.onblocked = function (event: IDBVersionChangeEvent) {
        errHandle(event);
        callBackOptions.error();
      };
      idbOpenRequest.onsuccess = function () {
        callBackOptions.data.result = DataManager.setDB(dbReq.result);
        doneOptions.done = true;
        done();
        // if (!(doneOptions.WaitUpgrade & WaitUpgrade.WAIT)) {
        //   done();
        // }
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
    return resultCB(ResultType.DDL, async callBackOptions => {
      // 如果当前有连接，则强制关闭
      if (this.isConn()) {
        DataManager.closeDB();
      }
      if (!options) return false;
      const { dname, tables, version } = options;
      if (!tables) {
        this.openDb(dname, version).then(res =>
          callBackOptions.success(res.result.name)
        );
        return;
      }
      // const tb = checkTableExist(tables);
      const stru = await innerDatabase([]);
      if (!stru) {
        this.openDb(dname, version, {
          type: ChangeStructureType.INIT,
          source: tables || []
        }).then(res => {
          callBackOptions.success(res.result);
        });
        return;
      }
      this.openDbs([
        [
          stru.dname,
          stru.version,
          {
            type: ChangeStructureType.INNER,
            source: stru.tables || []
          }
        ],
        [
          dname,
          version,
          {
            type: ChangeStructureType.INIT,
            source: tables || []
          }
        ]
      ])
        .then(async results => {
          await updateStructure(dname, tables, UpdateStructureAction.CREATE);
          return results[1];
        })
        .then(result => {
          callBackOptions.success(result.name);
        })
        .catch(err => {
          callBackOptions.error(err);
        });
      // callBackOptions.success();
    });
  }

  createDB(options: DataBase) {
    // todo...有问题。 见问题1
    return this.initDB(options);
  }

  createTable(table: Table) {
    return resultCB(ResultType.DDL, async callBackOptions => {
      createStore([table]);
      callBackOptions.success();
    });
  }

  /**
   * 删除store。 必须变更version  如果不传递version，则在原有的version上++
   * @param tableName
   * @param version
   * @returns  new version
   */
  dropTable(tableName: string, version?: number) {
    return resultCB(ResultType.DDL, async callBackOptions => {
      const db = DataManager.db;
      const has = db?.objectStoreNames.contains(tableName);
      if (!has) {
        callBackOptions.success();
        return;
      }
      let preVersion = version || DataManager.db?.version || 0;
      this.openDb(DataManager.dbName(), ++preVersion, {
        type: ChangeStructureType.DROP_TABLE,
        source: tableName
      }).then(() => {
        callBackOptions.success();
      });
    });
  }

  alterTable(table: AlterTable) {
    return resultCB(ResultType.DDL, async callBackOptions => {
      const result = changeStructureForAlter(
        DataManager.db!,
        DataManager.transaction!.objectStoreNames!,
        table
      );
      callBackOptions.success(result);
    });
  }

  isSupportMethod(methodName: string): boolean {
    if (!methodName || !isString(methodName)) return false;
    return this.suppoerMethods().indexOf(methodName) > -1;
  }

  suppoerMethods(): Array<string> {
    return ['select', 'insert', 'update', 'del', 'initDB'];
  }

  isConn() {
    return !!DataManager.db;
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

export * from './defination';
export { CommonConfig } from './errHandle';
export * from './operation';
