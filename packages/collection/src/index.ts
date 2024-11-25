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
  OpenDBSuccess,
  queryOptions,
  Table,
  TableFieldMeta,
  UpdateType
} from '@dswda/types';
import { ResultType } from './enum';
import { defineListener, get, indexedDB, isString } from '@dswda/shared';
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
  openStoreForTransaction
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

  /**
   ***** 以下都是基于同一个database。如果opendb打开的是一个新的database，就没有下面这些问题  *******
   *
   * 1. 当version不更新，使用openDB打开database时：
   *    就算数据结构不一致也不会触发数据结构的更新(当前没有强校验数据结构，indexeddb也没有做。)
   *
   * 2. 当升级version时，如果有重复的store name(store name 重复但是结构不一致时也不行)。会报错；如果有新的tables，则会添加上，
   *    但是已经存在的stores不会删除。只会增加新的store。
   *
   * 3. 如果想更新存在的store步骤：
   *     1. 打开database。
   *     2. 手动更新数据结构
   *     3. 开发者手动备份数据
   *     4. 删除数据库
   *     5. 创建一个新结构的数据库
   *     6. 根据新的数据结构选择性的导入数据
   *
   * todo... 后面的版本会考虑解决问题3。
   *
   */

  createStore(source);
}

function changeStructureForCreateTable(table: Table) {
  createStore([table]);
}

function changeStructureForDropTable(tableName: string) {
  DataManager.delStore(tableName);
}

// alter store structure data base
function changeStructureForAlter(
  transaction: IDBTransaction,
  tables: DOMStringList,
  source: AlterTable
) {
  if (!tables || !tables.length) {
    // 没有table 不需要修改
    return true;
  }
  const { name, actions } = source;
  if (!tables.contains(name)) {
    // 每次仅且修改一个table
    return false;
  }
  if (!actions || !actions.length) return true;

  for (let index = 0; index < actions.length; index++) {
    const { action, field } = actions[index];
    if (!validAction(action)) continue;
    oprationAction(transaction, action, field, name);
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
    case ChangeStructureType.ALTER_TABLE:
      changeStructureForAlter(transaction, tables, source as AlterTable);
      break;
    case ChangeStructureType.DROP_TABLE:
      changeStructureForDropTable(source as string);
      break;
    case ChangeStructureType.CREATE_TABLE:
      changeStructureForCreateTable(source as Table);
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
  transaction: IDBTransaction,
  action: AlterTableType,
  field: TableFieldMeta,
  tableName: string
) {
  const store = openStoreForTransaction(transaction, tableName);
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
  select(options: queryOptions): Promise<any> {
    return select(options as queryOptions);
  }

  insert(options: InsertType): Promise<any> {
    return insert(options);
  }

  update(options: UpdateType): Promise<any> {
    return update(options);
  }

  del(options: DeleteType): Promise<any> {
    return del(options);
  }

  accept: AcceptType = AcceptType.NORMAL;

  existMethod(name: string): boolean {
    if (!name) return false;
    return this.suppoerMethods().indexOf(name) > -1;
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
        callBackOptions.success<OpenDBSuccess>({
          upgrade: !!(doneOptions.WaitUpgrade & WaitUpgrade.DONE),
          // result: idbOpenRequest.result
          databaseName: get(
            idbOpenRequest,
            'result.name',
            DataManager.db?.name
          ),
          version: get(
            idbOpenRequest,
            'result.result.version',
            DataManager.dbVersion()
          )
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
        // 这儿的错误直接冒泡到上面。 如果捕获错误的话，会直接升级成功。当升级失败时，由开发者处理
        changeStructure(event, source);

        doneOptions.WaitUpgrade |= WaitUpgrade.DONE;

        return true;
      };
      idbOpenRequest.onerror = function (event: Event) {
        const message =
          (event.target as IDBOpenDBRequest)?.error?.message ||
          'An error occurred opening the database. Procedure';
        callBackOptions.error({ event, message });
      };
      idbOpenRequest.onblocked = function (event: IDBVersionChangeEvent) {
        errHandle(event);
        const message =
          (event.target as IDBOpenDBRequest)?.error?.message ||
          'The request has not finished.';
        callBackOptions.error({ event, message });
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
      callBackOptions.data.result = [
        {
          unit: 'MB',
          value: Number(usageInMB)
        }
      ];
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
      callBackOptions.data.result = [
        {
          unit: 'MB',
          value: Number(remainingInMB)
        }
      ];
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
        this.openDb(dname, version)
          .then(res => callBackOptions.success(res.result))
          .catch(result => {
            callBackOptions.error(result?.result);
          });
        return;
      }
      // const tb = checkTableExist(tables);
      const stru = await innerDatabase([]).catch(err => {
        callBackOptions.error(err);
      });
      if (!stru) {
        this.openDb(dname, version, {
          type: ChangeStructureType.INIT,
          source: tables || []
        })
          .then(res => {
            callBackOptions.success(res.result);
          })
          .catch(result => {
            callBackOptions.error(result?.result);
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
          await updateStructure(dname, tables, UpdateStructureAction.INSERT);
          return results[1];
        })
        .then(result => {
          callBackOptions.success(result.result);
        })
        .catch(err => {
          callBackOptions.error(err);
        });
      // callBackOptions.success();
    });
  }

  createDB(options: DataBase) {
    return this.initDB(options);
  }

  createTable(table: Table, version?: number) {
    return resultCB(ResultType.DDL, async callBackOptions => {
      if (this.isConn()) {
        DataManager.closeDB();
      }
      const db = DataManager.db;
      const has = db?.objectStoreNames.contains(table.name);
      if (has) {
        callBackOptions.error({
          message: `store ${table.name} already exists`
        });
        return;
      }
      let preVersion = version || DataManager.db?.version || 0;
      this.openDb(DataManager.dbName(), ++preVersion, {
        type: ChangeStructureType.CREATE_TABLE,
        source: table
      })
        .then(async res => {
          const result: OpenDBSuccess = res.result;
          await updateStructure(
            result.databaseName,
            [table],
            UpdateStructureAction.INSERT
          ).catch(data => {
            callBackOptions.error(data?.result);
          });
          callBackOptions.success(result);
        })
        .catch(data => {
          callBackOptions.error(data?.result);
        });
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
      if (this.isConn()) {
        DataManager.closeDB();
      }
      const db = DataManager.db;
      const has = db?.objectStoreNames.contains(tableName);
      if (!has) {
        callBackOptions.error({
          message: `No store found, store name: ${tableName}`
        });
        return;
      }
      let preVersion = version || DataManager.db?.version || 0;
      this.openDb(DataManager.dbName(), ++preVersion, {
        type: ChangeStructureType.DROP_TABLE,
        source: tableName
      })
        .then(async res => {
          const result: OpenDBSuccess = res.result;
          await updateStructure<string>(
            result.databaseName,
            tableName,
            UpdateStructureAction.DELETE
          ).catch(data => {
            callBackOptions.error(data?.result);
          });
          callBackOptions.success(result);
        })
        .catch(data => {
          callBackOptions.error(data?.result);
        });
    });
  }

  alterTable(table: AlterTable, version?: number) {
    return resultCB(ResultType.DDL, async callBackOptions => {
      if (this.isConn()) {
        DataManager.closeDB();
      }
      const db = DataManager.db;
      const has = db?.objectStoreNames.contains(table.name);
      if (!has) {
        callBackOptions.error({
          message: `No store found, store name: ${table.name}`
        });
        return;
      }
      let preVersion = version || DataManager.db?.version || 0;
      this.openDb(DataManager.dbName(), ++preVersion, {
        type: ChangeStructureType.ALTER_TABLE,
        source: table
      })
        .then(async res => {
          const result: OpenDBSuccess = res.result;
          callBackOptions.success(result);
        })
        .catch(data => {
          callBackOptions.error(data?.result);
        });
    });
  }

  isSupportMethod(methodName: string): boolean {
    if (!methodName || !isString(methodName)) return false;
    return this.suppoerMethods().indexOf(methodName) > -1;
  }

  suppoerMethods(): Array<string> {
    return [
      'select',
      'insert',
      'update',
      'del',
      'initDB',
      'delDB',
      'useSize',
      'residueSize',
      'createTable',
      'alterTable',
      'dropTable',
      'createDB',
      'openDB'
    ];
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
