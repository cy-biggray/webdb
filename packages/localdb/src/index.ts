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
  ResultData,
  ResultDDL,
  ResultType,
  Table,
  TableFieldMeta,
  UpdateType,
  InsertResult,
  UpdateResult,
  DeleteResult,
  WaitUpgrade,
  StorageSizeResult,
  SqlResult,
  TableMutationResult,
  DatabaseDeleteResult
} from '@dswda/types';
import { isString, promise, promiseResolve, resultCB } from '@dswda/shared';

import dbManager, {
  innerDatabase,
  innerDB,
  isInnerType,
  setInnerDB,
  updateStructure,
  UpdateStructureAction
} from './manager';

import Core, {
  CoreDataTablesStore,
  CoreError,
  CoreSuccess,
  CoreUpGradeNeeded,
  Engine
} from './core';
import { del, insert, select, update } from './operation';
import { __internalDatabase } from './common/config';
import type { StorageFactoryInterface } from './core/storage';

export type { StorageFactoryInterface };
export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

function validAction(action: AlterTableType) {
  if (!action) return false;
  return action === AlterTableType.ADD || action === AlterTableType.DROP;
}

async function changeStructure<S = Array<Table>>(
  event: CoreSuccess,
  structure: OpenDBSource<S> | undefined,
  core: Core
) {
  if (!structure) {
    return true;
  }
  if (!event) {
    return false;
  }
  const { target } = event;
  const storeMap = target.db.storeNameMap;
  const { type, source } = structure;
  switch (type) {
    case ChangeStructureType.INIT:
      await changeStructureForInit(
        core,
        storeMap,
        source as unknown as Array<Table>
      );
      break;
    case ChangeStructureType.ALTER_TABLE:
      await changeStructureForAlter(
        core,
        storeMap,
        source as unknown as AlterTable
      );
      break;
    case ChangeStructureType.DROP_TABLE:
      await changeStructureForDropTable(core, source as unknown as string);
      break;
    case ChangeStructureType.CREATE_TABLE:
      await changeStructureForCreateTable(core, source as unknown as Table);
      break;
    case ChangeStructureType.INNER:
      // Inner 理论上只有第一次add，不会 alter | drop | modify
      await changeStructureForInit(
        core,
        storeMap,
        source as unknown as Array<Table>
      );
      break;
  }
}

async function changeStructureForCreateTable(core: Core, table: Table) {
  await core.createStore(table);
}
function changeStructureForDropTable(core: Core, tableName: string) {
  return core.dropTable(tableName);
}
async function changeStructureForAlter(
  core: Core,
  tableMap: Map<string, CoreDataTablesStore>,
  source: AlterTable
) {
  const { name, actions } = source;
  if (!tableMap.has(name)) {
    // 每次仅且修改一个table
    return false;
  }
  if (!actions || !actions.length) return true;
  for (let index = 0; index < actions.length; index++) {
    const { action, field } = actions[index];
    if (!validAction(action)) continue;
    await oprationAction(core, action, field, name);
  }
}

function oprationAction(
  core: Core,
  action: AlterTableType,
  field: TableFieldMeta,
  tableName: string
) {
  switch (action) {
    case AlterTableType.ADD:
      core.addField(tableName, field);
      break;
    case AlterTableType.DROP:
      // 检查 column 是否存在（待完善）
      core.deleteField(tableName, field.name);
      break;
  }
}

async function changeStructureForInit(
  core: Core,
  tableMap: Map<string, CoreDataTablesStore>,
  tables: Array<Table>
) {
  if (!tableMap || !tableMap.size) {
    await core.createStore(tables);
    return true;
  }
  await core.createStore(tables);
}

type OpenDbArgs = [
  name: string,
  version?: number,
  source?: OpenDBSource<unknown>
];

class LocalStore implements AbstractDB {
  accept: AcceptType = AcceptType.STORE;
  core: Core;
  constructor(engine: Engine | StorageFactoryInterface) {
    this.core = new Core(engine);
    dbManager.unitCore(this.core);
  }

  private async syncActiveDatabase(databaseName: string, version: number) {
    const latest = await this.core.get(databaseName);
    if (!latest) {
      this.core.db.setVersion(version);
      return;
    }
    this.core.db.initData(
      databaseName,
      Object.assign(latest, { version }),
      true
    );
  }

  sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>> {
    return resultCB<ResultDDL<SqlResult<R>>>(
      ResultType.DDL,
      callBackOptions => {
        callBackOptions.error('Method not implemented. sql: ' + sql);
      }
    );
  }

  delDB(name: string): Promise<ResultData<DatabaseDeleteResult>> {
    return resultCB<ResultDDL<DatabaseDeleteResult>>(
      ResultType.DDL,
      callBackOptions => {
        const delResult = this.core.deleteDatabase(name);
        callBackOptions.success(delResult);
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
        const has = this.core.db.hasStore(table.name);
        if (has) {
          callBackOptions.error({
            message: `store ${table.name} already exists`
          });
          return;
        }
        let preVersion = version || this.core.db.version() || 0;
        this.openDb(this.core.db.databaseName, ++preVersion, {
          type: ChangeStructureType.CREATE_TABLE,
          source: table
        })
          .then(async res => {
            const result = res.result;
            await this.openInnerDB();
            try {
              await updateStructure(
                this.core,
                result.databaseName,
                [table],
                UpdateStructureAction.INSERT
              );
            } catch (error) {
              callBackOptions.error(error);
              return;
            }
            await this.syncActiveDatabase(result.databaseName, result.version);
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
        const has = this.core.db.hasStore(tableName);
        if (!has) {
          callBackOptions.error({
            message: `No store found, store name: ${tableName}`
          });
          return;
        }
        let preVersion: number = version || this.core.db.version() || 0;
        this.openDb(this.core.db.databaseName, ++preVersion, {
          type: ChangeStructureType.DROP_TABLE,
          source: tableName
        })
          .then(async res => {
            const result = res.result;
            await this.openInnerDB();
            try {
              await updateStructure<string>(
                this.core,
                result.databaseName,
                tableName,
                UpdateStructureAction.DELETE
              );
            } catch (error) {
              callBackOptions.error(error);
              return;
            }
            await this.syncActiveDatabase(result.databaseName, result.version);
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
        const has = this.core.db.hasStore(table.name);
        if (!has) {
          callBackOptions.error({
            message: `No store found, store name: ${table.name}`
          });
          return;
        }
        let preVersion = version || this.core.db.version() || 0;
        this.openDb(this.core.db.databaseName, ++preVersion, {
          type: ChangeStructureType.ALTER_TABLE,
          source: table
        })
          .then(async res => {
            const result = res.result;
            await this.syncActiveDatabase(result.databaseName, result.version);
            callBackOptions.success(result);
          })
          .catch(data => {
            callBackOptions.error(data?.result);
          });
      }
    );
  }

  openDb<S>(name: string, version?: number, source?: OpenDBSource<S>) {
    const core = this.core;
    const doneOptions = {
      WaitUpgrade: WaitUpgrade.DONE,
      done: false
    };
    return resultCB<ResultDDL<OpenDBSuccess>>(
      ResultType.DDL,
      async callBackOptions => {
        const idbOpenRequest = await this.core.open(name, version);
        function done() {
          callBackOptions.success({
            upgrade: !!(doneOptions.WaitUpgrade & WaitUpgrade.DONE),
            databaseName: idbOpenRequest.databaseName!,
            version: idbOpenRequest.version!
          });
        }
        idbOpenRequest.onupgradeneeded = async function (
          event: CoreUpGradeNeeded
        ) {
          doneOptions.WaitUpgrade |= WaitUpgrade.WAIT;
          // 这儿的错误直接冒泡到上面。如果捕获错误的话，会直接升级成功。当升级失败时，由开发者处理
          await changeStructure<S>(event, source, core);
          doneOptions.WaitUpgrade |= WaitUpgrade.DONE;
          return true;
        };
        idbOpenRequest.onerror = function (event: CoreError) {
          const message =
            (event.target as Storage)?.error?.message ||
            'An error occurred opening the database. Procedure';
          callBackOptions.error({ event, message });
        };
        idbOpenRequest.onsuccess = function (event: CoreSuccess) {
          if (isInnerType(source?.type)) {
            setInnerDB(event.target.db);
          } else {
            core.setDB(event.target.db);
            dbManager.setDB(event.target.db);
          }
          done();
        };
      }
    );
  }

  async openInnerDB() {
    if (innerDB) {
      return false;
    }
    // 不存在， 创建？

    try {
      dbManager.switchDB(this.core.db);
      await this.openDb(__internalDatabase);
      dbManager.switchDB();
    } catch (error) {
      // 空实现
    }
  }

  /**
   * @param options
   * @returns
   */
  initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>> {
    return resultCB<ResultDDL<OpenDBSuccess>>(
      ResultType.DDL,
      async callBackOptions => {
        if (!options) return false;
        const { dname, tables, version } = options;
        if (!tables) {
          // create rmpty database
          this.openDb(dname, version)
            .then(res => callBackOptions.success(res.result))
            .catch(result => {
              callBackOptions.error(result?.result);
            });
          return;
        }
        const stru = await innerDatabase(this.core, []).catch(err => {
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
            await updateStructure(
              this.core,
              dname,
              tables,
              UpdateStructureAction.INSERT
            );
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

  select<R = unknown>(
    options: QueryOptions
  ): Promise<ResultData<QueryResult<R>>> {
    return select(this.core, options as QueryOptions) as Promise<
      ResultData<QueryResult<R>>
    >;
  }

  insert(options: InsertType): Promise<ResultData<InsertResult>> {
    return insert(this.core, options);
  }

  del(options: DeleteType): Promise<ResultData<DeleteResult>> {
    return del(this.core, options);
  }

  update<R = unknown>(
    options: UpdateType
  ): Promise<ResultData<UpdateResult<R>>> {
    return update(this.core, options) as Promise<ResultData<UpdateResult<R>>>;
  }

  isSupportMethod(methodName: string): boolean {
    if (!methodName || !isString(methodName)) return false;
    return this.supportMethods().indexOf(methodName) > -1;
  }

  readonly name = 'localdb';

  get(name: string) {
    return promise((res, rej) => {
      try {
        res(localStorage.getItem(name));
      } catch (error) {
        rej(error);
      }
    });
  }

  set(k: string, v: unknown) {
    try {
      localStorage.setItem(k, String(v));
      return promiseResolve(true);
    } catch (error) {
      throw new Error(error as string);
    }
  }

  useSize(): Promise<ResultData<StorageSizeResult>> {
    return resultCB<ResultDDL<StorageSizeResult>>(
      ResultType.DDL,
      async callBackOptions => {
        this.core.storage
          .useSize()
          .then(source => {
            callBackOptions.data.result = [source];
            callBackOptions.success();
          })
          .catch(err => {
            callBackOptions.error(err);
          });
      }
    );
  }

  residueSize(): Promise<ResultData<StorageSizeResult>> {
    return resultCB<ResultDDL<StorageSizeResult>>(
      ResultType.DDL,
      async callBackOptions => {
        this.core.storage
          .residueSize()
          .then(source => {
            callBackOptions.data.result = [source];
            callBackOptions.success();
          })
          .catch(err => {
            callBackOptions.error(err);
          });
      }
    );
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

  existMethod(name: string): boolean {
    if (!name) return false;
    return this.supportMethods().indexOf(name) > -1;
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

  isConn() {
    return !!this.core.hasDB();
  }
}

let active: LocalStore | null = null;

function Create() {
  if (active) {
    return active;
  }
  active = new LocalStore(Engine.LOCAL);
  return active;
}
export default Create();

export { LocalStore };
