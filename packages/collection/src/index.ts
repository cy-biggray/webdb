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
  QueryOptions,
  QueryResult,
  Table,
  TableFieldMeta,
  UpdateType,
  ResultType,
  WaitUpgrade,
  ResultData,
  ResultDDL,
  InsertResult,
  UpdateResult,
  DeleteResult,
  StorageSizeResult,
  SqlResult,
  TableMutationResult,
  DatabaseDeleteResult
} from '@dswda/types';
import {
  resultCB,
  defineListener,
  formatUnits,
  get,
  indexedDB,
  isString,
  errHandle,
  CommonConfig
} from '@dswda/shared';
import DataManager, {
  isInnerType,
  innerDatabase,
  setInnerDB,
  UpdateStructureAction,
  updateStructure
} from './manager';
import {
  addFields,
  createStore,
  delIndex,
  openStoreForTransaction
} from './definition/index';
import { select, insert, del, update } from './operation';

export let dbReq: IDBOpenDBRequest;
// store
export const name = 'indexeddb';

export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

export type OpenDatabase = {
  upgrade: boolean;
  result: unknown;
};

type OpenDbArgs = [
  name: string,
  version?: number,
  source?: OpenDBSource<unknown>
];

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
      changeStructureForInit(tables, source as unknown as Array<Table>);
      break;
    case ChangeStructureType.ALTER_TABLE:
      changeStructureForAlter(
        transaction,
        tables,
        source as unknown as AlterTable
      );
      break;
    case ChangeStructureType.DROP_TABLE:
      changeStructureForDropTable(source as unknown as string);
      break;
    case ChangeStructureType.CREATE_TABLE:
      changeStructureForCreateTable(source as unknown as Table);
      break;

    case ChangeStructureType.INNER:
      // Inner 理论上只有第一次add， 不会 alter | drop | modify
      changeStructureForInit(tables, source as unknown as Array<Table>);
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
      // 检查 column 是否存在（待完善）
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
  select<R = unknown>(
    options: QueryOptions
  ): Promise<ResultData<QueryResult<R>>> {
    return select(options as QueryOptions) as Promise<
      ResultData<QueryResult<R>>
    >;
  }

  insert(options: InsertType): Promise<ResultData<InsertResult>> {
    return insert(options);
  }

  update<R = unknown>(
    options: UpdateType
  ): Promise<ResultData<UpdateResult<R>>> {
    return update(options) as Promise<ResultData<UpdateResult<R>>>;
  }

  del(options: DeleteType): Promise<ResultData<DeleteResult>> {
    return del(options);
  }

  accept: AcceptType = AcceptType.STORE;

  existMethod(name: string): boolean {
    if (!name) return false;
    return this.supportMethods().indexOf(name) > -1;
  }

  sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>> {
    return resultCB<ResultDDL<SqlResult<R>>>(
      ResultType.DDL,
      callBackOptions => {
        callBackOptions.error('Method not implemented. sql: ' + sql);
      }
    );
  }

  async openDbs(
    list: Array<OpenDbArgs>
  ): Promise<Array<ResultData<OpenDBSuccess>>> {
    const results: Array<ResultData<OpenDBSuccess>> = [];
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
    return resultCB<ResultDDL<OpenDBSuccess>>(
      ResultType.DDL,
      callBackOptions => {
        if (!indexedDB) {
          callBackOptions.error(
            'The current environment does not support IndexedDB'
          );
          return;
        }
        const idbOpenRequest = (dbReq = indexedDB.open(name, version));
        defineListener(doneOptions, 'WaitUpgrade', WaitUpgrade.NONE, {
          set(value) {
            if (typeof value !== 'number') {
              return;
            }
            if (value & WaitUpgrade.DONE && doneOptions.done) {
              done();
            }
          }
        });

        function done() {
          callBackOptions.success({
            upgrade: !!(doneOptions.WaitUpgrade & WaitUpgrade.DONE),
            databaseName: get<string, string>(
              idbOpenRequest,
              'result.name',
              DataManager.db?.name || ''
            ),
            version: get<number, number>(
              idbOpenRequest,
              'result.result.version',
              DataManager.dbVersion()
            )
          });
        }

        idbOpenRequest.onupgradeneeded = function (
          event: IDBVersionChangeEvent
        ) {
          doneOptions.WaitUpgrade |= WaitUpgrade.WAIT;
          if (isInnerType(source?.type)) {
            setInnerDB(idbOpenRequest.result);
          }
          // 这儿的错误直接冒泡到上面。 如果捕获错误的话，会直接升级成功。当升级失败时，由开发者处理
          changeStructure<S>(event, source);

          doneOptions.WaitUpgrade |= WaitUpgrade.DONE;

          return true;
        };

        idbOpenRequest.onerror = function (event: Event) {
          const message =
            (event.target as IDBOpenDBRequest)?.error?.message ||
            'An error occurred opening the database. Procedure';
          callBackOptions.error({ event, message });
        };

        idbOpenRequest.onblocked = function (event: Event) {
          errHandle('An error occurred opening db', event);
          const message =
            (event.target as IDBOpenDBRequest)?.error?.message ||
            'The request has not finished.';
          callBackOptions.error({ event, message });
        };

        // 合并两个 onsuccess 处理程序的逻辑
        idbOpenRequest.onsuccess = function () {
          // 1. 根据 source 类型设置正确的数据库实例
          if (source) {
            if (!isInnerType(source.type)) {
              DataManager.setDB(idbOpenRequest.result);
            } else {
              setInnerDB(idbOpenRequest.result);
            }
          }

          // 2. 设置结果并标记完成
          doneOptions.done = true;
          done();
        };
      }
    );
  }

  useSize(): Promise<ResultData<StorageSizeResult>> {
    return resultCB<ResultDDL<StorageSizeResult>>(
      ResultType.DDL,
      async callBackOptions => {
        if (!supportEstimate) {
          callBackOptions.error(
            'The current browser does not support storage statistics'
          );
          return;
        }
        const { usage } = await navigator.storage.estimate();
        callBackOptions.data.result = [formatUnits(usage!)];
        callBackOptions.success();
      }
    );
  }

  residueSize(): Promise<ResultData<StorageSizeResult>> {
    return resultCB<ResultDDL<StorageSizeResult>>(
      ResultType.DDL,
      async callBackOptions => {
        if (!supportEstimate) {
          callBackOptions.error(
            'The current browser does not support storage statistics'
          );
          return;
        }
        const { usage, quota } = await navigator.storage.estimate();
        callBackOptions.data.result = [formatUnits(quota! - usage!)];
        callBackOptions.success();
      }
    );
  }

  delDB(name: string): Promise<ResultData<DatabaseDeleteResult>> {
    return resultCB<ResultDDL<DatabaseDeleteResult>>(
      ResultType.DDL,
      callBackOptions => {
        if (!indexedDB) {
          callBackOptions.error(
            'The current environment does not support IndexedDB'
          );
          return;
        }
        const delResult = indexedDB.deleteDatabase(name);
        delResult.onerror = function (event) {
          callBackOptions.error(event);
        };
        delResult.onsuccess = function () {
          callBackOptions.success(true);
        };
      }
    );
  }

  /**
   * @param options
   * @returns
   */
  initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>> {
    return resultCB<ResultDDL<OpenDBSuccess>>(
      ResultType.DDL,
      async callBackOptions => {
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
      }
    );
  }

  createDB(options: DataBase): Promise<ResultData<OpenDBSuccess>> {
    return this.initDB(options);
  }

  createTable(
    table: Table,
    version?: number
  ): Promise<ResultData<TableMutationResult>> {
    return resultCB<ResultDDL<TableMutationResult>>(
      ResultType.DDL,
      async callBackOptions => {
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
            const result = res.result;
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
      }
    );
  }

  /**
   * 删除store。 必须变更version  如果不传递version，则在原有的version上++
   * @param tableName
   * @param version
   * @returns  new version
   */
  dropTable(
    tableName: string,
    version?: number
  ): Promise<ResultData<TableMutationResult>> {
    return resultCB<ResultDDL<TableMutationResult>>(
      ResultType.DDL,
      async callBackOptions => {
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
            const result = res.result;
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
      }
    );
  }

  alterTable(
    table: AlterTable,
    version?: number
  ): Promise<ResultData<TableMutationResult>> {
    return resultCB<ResultDDL<TableMutationResult>>(
      ResultType.DDL,
      async callBackOptions => {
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
            const result = res.result;
            callBackOptions.success(result);
          })
          .catch(data => {
            callBackOptions.error(data?.result);
          });
      }
    );
  }

  isSupportMethod(methodName: string): boolean {
    if (!methodName || !isString(methodName)) return false;
    return this.supportMethods().indexOf(methodName) > -1;
  }

  supportMethods(): Array<string> {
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

  private isConn() {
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

export * from './definition';
export { CommonConfig };
export * from './operation';
