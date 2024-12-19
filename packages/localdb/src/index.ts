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
  ResultType,
  Table,
  TableFieldMeta,
  UpdateType,
  WaitUpgrade
} from '@dswda/types';
import {
  formatUnits,
  isString,
  promise,
  promiseResolve,
  resultCB
} from '@dswda/shared';

import dbManager, {
  innerDatabase,
  innerDB,
  isInnerType,
  setInnerDB,
  updateStructure,
  UpdateStructureAction
} from './DataManager';

import Core, {
  CoreDataTablesStore,
  CoreError,
  CoreSuccess,
  CoreUpGradeNeeded,
  Engine
} from './core';
import DatabaseFactory from './core/DatabaseFactory';
import { del, insert, select, update } from './operation';
import { __internalDatabase } from './common/config';

export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

function validAction(action: AlterTableType) {
  if (!action) return false;
  return action === AlterTableType.ADD || action === AlterTableType.DROP;
}

function changeStructure<S = Array<Table>>(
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
      changeStructureForInit(core, storeMap, source as Array<Table>);
      break;
    case ChangeStructureType.ALTER_TABLE:
      changeStructureForAlter(core, storeMap, source as AlterTable);
      break;
    case ChangeStructureType.DROP_TABLE:
      changeStructureForDropTable(core, source as string);
      break;
    case ChangeStructureType.CREATE_TABLE:
      changeStructureForCreateTable(core, source as Table);
      break;
    case ChangeStructureType.INNER:
      // Inner 理论上只有第一次add，不会 alter | drop | modify
      changeStructureForInit(core, storeMap, source as Array<Table>);
      break;
  }
}

function changeStructureForCreateTable(core: Core, table: Table) {
  core.createStore(table);
}
function changeStructureForDropTable(core: Core, tableName: string) {
  return core.dropTable(tableName);
}
function changeStructureForAlter(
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
    oprationAction(core, action, field, name);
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
      // todo... 判断column是否存在
      core.deleteField(tableName, field.name);
      break;
  }
}

function changeStructureForInit(
  core: Core,
  tableMap: Map<string, CoreDataTablesStore>,
  tables: Array<Table>
) {
  if (!tableMap || !tableMap.size) {
    core.createStore(tables);
    return true;
  }
  core.createStore(tables);
}

class LocalStore implements AbstractDB {
  accept: AcceptType = AcceptType.NORMAL;
  core: Core;
  constructor(engine: Engine = Engine.LOCAL) {
    this.core = new Core(engine);
    dbManager.unitCore(this.core);
  }

  delDB(name: string): Promise<any> {
    return resultCB(ResultType.DDL, callBackOptions => {
      const delResult = this.core.deleteDatabase(name);
      callBackOptions.success(delResult);
    });
  }

  createDB(options: DataBase) {
    return this.initDB(options);
  }

  createTable(table: Table, version?: number) {
    return resultCB(ResultType.DDL, async callBackOptions => {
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
          const result: OpenDBSuccess = res.result;
          await this.openInnerDB();
          await updateStructure(
            this.core,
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
          const result: OpenDBSuccess = res.result;
          await this.openInnerDB();
          await updateStructure<string>(
            this.core,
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
        source: table.name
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

  openDb<S>(name: string, version?: number, source?: OpenDBSource<S>) {
    const core = this.core;
    const doneOptions = {
      WaitUpgrade: WaitUpgrade.DONE,
      done: false
    };
    return resultCB(ResultType.DDL, async callBackOptions => {
      const idbOpenRequest = this.core.open(name, version);
      function done() {
        callBackOptions.success<OpenDBSuccess<DatabaseFactory>>({
          upgrade: !!(doneOptions.WaitUpgrade & WaitUpgrade.DONE),
          databaseName: idbOpenRequest.databaseName!,
          version: idbOpenRequest.version!
        });
      }
      idbOpenRequest.onupgradeneeded = function (event: CoreUpGradeNeeded) {
        doneOptions.WaitUpgrade |= WaitUpgrade.WAIT;
        // 这儿的错误直接冒泡到上面。如果捕获错误的话，会直接升级成功。当升级失败时，由开发者处理
        changeStructure<S>(event, source, core);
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
          dbManager.setDB(event.target.db);
        }
        callBackOptions.data.result = event.result;
        done();
      };
    });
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
      // todo...
    }
  }

  /**
   * @param options
   * @returns
   */
  initDB(options: DataBase) {
    return resultCB(ResultType.DDL, async callBackOptions => {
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
      // callBackOptions.success();
    });
  }

  select(options: queryOptions): Promise<any> {
    return select(this.core, options as queryOptions);
  }

  insert(options: InsertType): Promise<any> {
    return insert(this.core, options);
  }

  del(options: DeleteType): Promise<any> {
    return del(this.core, options);
  }

  update(options: UpdateType): Promise<any> {
    return update(this.core, options);
  }

  isSupportMethod(methodName: string): boolean {
    if (!methodName || !isString(methodName)) return false;
    return this.suppoerMethods().indexOf(methodName) > -1;
  }

  readonly name = 'localdb';

  get(name: string) {
    return promise((res, rej) => {
      try {
        res!(localStorage.getItem(name));
      } catch (error) {
        rej!(error);
      }
    });
  }

  set(k: string, v: any): Promise<any> {
    // debugger;
    try {
      localStorage.setItem(k, v);
      return promiseResolve(true);
    } catch (error) {
      throw new Error(error as string);
    }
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
      callBackOptions.data.result = [formatUnits(usage!)];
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
      callBackOptions.data.result = [formatUnits(quota! - usage!)];
      callBackOptions.success();
    });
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

  existMethod(name: string): boolean {
    if (!name) return false;
    return this.suppoerMethods().indexOf(name) > -1;
  }

  async openDbs(list: Array<Array<any>>) {
    const results = [];
    for (let index = 0; index < list.length; index++) {
      const param = list[index];
      // @ts-ignore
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
  active = new LocalStore();
  return active;
}
export default Create();

export { LocalStore };
