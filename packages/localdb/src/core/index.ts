import {
  error,
  getLength,
  isArray,
  isObject,
  isString,
  promise,
  promiseResolve,
  warnHandle
} from '@dswda/shared';
import DatabaseFactory, { CursorCallBackValue } from './DatabaseFactory';
import { InsertTypeMeta, JoinType, Table, TableFieldMeta } from '@dswda/types';
import { CustomCursor } from '../operation/where';
import type { CursorRecordList, CursorResult } from '../operation/where';
import TempTable from '../operation/TempTable';
import { isLeftJoin } from '../common/utils';
import { StorageFactory, StorageFactoryInterface } from './storage';
import { CoreData, CoreOpen, CoreTarget, Engine } from './types';
export {
  CoreData,
  CoreDataTables,
  CoreDataTablesStore,
  CoreError,
  CoreOpen,
  CoreTarget,
  CoreUpGradeNeeded,
  Engine
} from './types';

// 内置storage
export type CoreSuccess = {
  //   oldVersion?: number | null;
  //   newVersion?: number | null;
  target: CoreTarget;
  result: CoreData | null | undefined; // 存储的数据
};

// 前缀

const DB_PREFIX = '__iternal__database__';

const VALID_KEY_REG = new RegExp('^' + DB_PREFIX + '.+');

function getBuiltinStorage() {
  const scope = typeof globalThis !== 'undefined' ? globalThis : undefined;
  return {
    LOCAL: scope ? scope.localStorage : undefined,
    SESSION: scope ? scope.sessionStorage : undefined
  };
}

export type UseSize = {
  unit: string;
  value: number;
};

export interface CoreDefine {
  open(name: string, version: number | undefined): Promise<CoreOpen<this>>;
}

/**
 * Storage的api调用。
 *   1.增加版本管理(参考indexeddb)。 可以忽略版本号
 *
 * 规则如下：
 *
 *   1. 每一行为一个database.以字符串形式存储(Storage的限制)
 *   2. INIT_VERSION 为初始化版本号。 每次存储时，校验版本号，数据不符合时删除数据，然后重置版本号
 *   3. VERSION 为版本号的item key.
 *
 */

class Core implements CoreDefine {
  storage: StorageFactoryInterface = new StorageFactory(
    getBuiltinStorage().LOCAL
  );

  db: DatabaseFactory;

  constructor(public engine: Engine | StorageFactoryInterface) {
    this.loadEngine(engine);
    this.db = new DatabaseFactory();
  }

  setDB(db: DatabaseFactory) {
    if (!db) return null;
    this.db = db;
    return db;
  }

  loadEngine(engine: Engine | StorageFactoryInterface) {
    const storage = getBuiltinStorage();
    if (engine === Engine.LOCAL) {
      this.storage = new StorageFactory(storage.LOCAL);
    } else if (engine === Engine.SESSION) {
      this.storage = new StorageFactory(storage.SESSION);
    } else {
      // 自定义存储引擎
      this.storage = engine as StorageFactoryInterface;
    }
    return this;
  }

  async databases(): Promise<Array<string>> {
    const keys = [];
    for (let index = 0; index < this.storage.length; index++) {
      const key = await this.storage.key(index);
      if (!key) {
        continue;
      }
      const valid = this.validInnerDatabaseKey(key);
      if (!valid) continue;
      keys.push(this.decryptDatabaseName(key));
    }
    return keys;
  }

  deleteDatabase(name: string) {
    this.removeItem(name);
    return true;
  }

  validVersion(version: number): boolean {
    if (!version || !Number(version)) return false;
    return true;
  }

  async hasVersion(databaseName: string) {
    const version = await this.getDatabaseVersion(databaseName);
    if (version === null || version === undefined) {
      return true;
    }
    // 异常数据 ｜ 被人为修改版本号为非number类型。 result： 重置版本号

    if (!Number(version)) {
      warnHandle(
        'The version number has been changed to an invalid value and has been reset'
      );
      return false;
    }
    if (!version) {
      // 没有version(包括0)，初始化
      return false;
    }
    return true;
  }

  //   给添加database的地方添加前缀，后面可以考虑对key进行加密
  encipherDatabaseName(databaseName: string) {
    return DB_PREFIX + databaseName;
  }

  decryptDatabaseName(databaseName: string) {
    if (!databaseName) return databaseName;
    return databaseName.replace(new RegExp(DB_PREFIX), '');
  }

  //   对数据解包
  unpackData(result: string | null | undefined) {
    return JSON.parse(result || 'null');
  }

  //  对数据打包
  packagedData(result: CoreData | string | null): string {
    if (isString(result)) {
      return result as string;
    }
    return JSON.stringify(result);
  }

  get(databaseName: string): Promise<CoreData | null | undefined> {
    if (!this.storage) {
      return promiseResolve(null);
    }
    return this.getItem(databaseName);
  }

  hasDB() {
    return !!this.get(this.db.databaseName);
  }

  async open(
    name: string,
    version: number | undefined
  ): Promise<CoreOpen<this>> {
    const returnData: CoreOpen<this> = {};

    const callError = (message?: unknown) => {
      returnData.onerror &&
        returnData.onerror.call(this, {
          message,
          target: {
            databaseName: name,
            db: null
          },
          result: null
        });
    };
    const callSuccess = (result: CoreData | null | undefined) => {
      returnData.databaseName = name;
      returnData.version = version;

      returnData.onsuccess &&
        returnData.onsuccess.call(this, {
          target: {
            databaseName: name,
            db: this.db
          },
          result
        });
    };

    const callUpgradeNeeded = (
      result: CoreData | null | undefined,
      oldVersion: number | null,
      newVersion: number
    ) => {
      return (
        returnData.onupgradeneeded &&
        returnData.onupgradeneeded.call(this, {
          target: { databaseName: name, db: this.db },
          result,
          oldVersion,
          newVersion
        })
      );
    };
    setTimeout(async () => {
      try {
        // non existent database
        if (!(await this.hasDatabase(name))) {
          this.checkDBConsistency(name, null);
          await this.initializesDatabaseData(name, 1);
          await callUpgradeNeeded(this.db.value, 0, 1);
          callSuccess(this.db.value);
          return returnData;
        }

        const databaseData: CoreData = await this.getItem(name);
        this.checkDBConsistency(name, databaseData);
        const getVersion = () => {
          const version = this.getDatabaseVersionForData(databaseData);
          return Number(version);
        };
        if (version === undefined) {
          // 不传入版本号，使用当前的database的版本号。如果存储的数据异常，则给默认0.
          version = getVersion();
        }
        if (!(await this.hasVersion(name))) {
          // 新打开的(如果认为的修改version，这时候打开的database数据会被重置)
          await this.initializesDatabaseData(name, version);
          callSuccess(this.db.value);
          return returnData;
        }
        if (Number(version) < getVersion()) {
          callError(
            'The open version cannot be earlier than the current version'
          );
          return returnData;
        }
        let result = await this.get(name);
        if (Number(version) > getVersion()!) {
          await callUpgradeNeeded(result, getVersion(), version);
        }
        result = await this.get(name);
        this.db.setValue(Object.assign(result!, { version }));
        await this.flush();
        callSuccess(this.db.value);
      } catch (error) {
        callError(error);
      }
    }, 0);
    return returnData;
  }

  async initializesDatabaseData(
    name: string,
    version: number,
    flush = true,
    resetLoad = true
  ): Promise<CoreData> {
    const result = { version, tables: null };
    this.db.initData(name, result, resetLoad);
    if (flush) {
      await this.flush();
    }
    return result;
  }

  private validInnerDatabaseKey(key: string): boolean {
    if (!key) return false;
    return VALID_KEY_REG.test(key);
  }

  private async setItem(key: string, value: string) {
    const encipherkey = this.encipherDatabaseName(key);
    await this.storage.setItem(encipherkey, value);
    return this;
  }

  private async getItem(key: string) {
    const encipherKey = this.encipherDatabaseName(key);
    const result = await this.storage.getItem(encipherKey);
    try {
      return JSON.parse(result || 'null');
    } catch (err) {
      error('database data exception: ' + err);
    }
  }

  private async flush() {
    await this.setItem(this.db.databaseName, this.packagedData(this.db.value));
  }

  private async hasDatabase(databaseName: string) {
    const encipherKey = this.encipherDatabaseName(databaseName);
    const result = await this.storage.getItem(encipherKey);
    return result !== null && typeof result !== 'undefined';
  }

  private removeItem(key: string) {
    const encipherKey = this.encipherDatabaseName(key);
    return this.storage.removeItem(encipherKey);
  }

  //   open成功后，检查是否是同一个database,core只保留最后一个databaseFactory

  private checkDBConsistency(databaseName: string, result: CoreData | null) {
    if (!this.db.databaseName) {
      this.db = new DatabaseFactory(databaseName, result);
      return false;
    }
    if (this.db.databaseName === databaseName) {
      this.db.initData(databaseName, result, true);
      return true;
    }
    this.db = new DatabaseFactory(databaseName, result);
    return false;
  }

  async getDatabaseVersion(databaseName: string) {
    const result = await this.getItem(databaseName);
    if (!result || !isObject(result)) return undefined;
    return result.version;
  }

  getDatabaseVersionForData(data: CoreData) {
    if (!isObject(data)) return null;
    const { version } = data;
    return version || null;
  }

  private async hydrateCurrentDatabase() {
    const databaseName = this.db.databaseName;
    if (!databaseName) {
      return;
    }
    const latest = await this.get(databaseName);
    if (!latest) {
      return;
    }
    this.db.initData(databaseName, latest, true);
  }

  async createStore(tables: Array<Table> | Table) {
    if (!isArray(tables)) {
      tables = [tables as Table];
    }
    await this.hydrateCurrentDatabase();
    this.db.createStore(tables as Array<Table>);
    await this.flush();
  }

  async insert(tableName: string, values: Array<InsertTypeMeta>) {
    if (!tableName || !values) {
      error('table name cannot be empty');
      return false;
    }

    const insertData: Array<InsertTypeMeta> = [];
    for (const key in values) {
      if (!Object.prototype.hasOwnProperty.call(values, key)) {
        continue;
      }
      const meta = values[key];
      insertData.push(meta);
    }
    if (!insertData.length) {
      error('insert at least one piece of data');
      return false;
    }
    const result = this.db.insert(tableName, insertData);
    await this.flush();
    return result;
  }

  selectAll(tableName: string) {
    return this.db.select(tableName);
  }

  async deleteAll(tableName: string) {
    const result = this.db.clear(tableName);
    await this.flush();
    return result;
  }

  async dropTable(tableNames: Array<string> | string) {
    if (!isArray(tableNames)) {
      tableNames = [tableNames as string];
    }
    await this.hydrateCurrentDatabase();
    this.db.dropTables(tableNames as Array<string>);
    await this.flush();
  }

  async addFields(tableName: string, fields: Array<TableFieldMeta>) {
    await this.hydrateCurrentDatabase();
    this.db.addFields(tableName, fields);
    await this.flush();
  }

  async addField(tableName: string, field: TableFieldMeta) {
    await this.hydrateCurrentDatabase();
    this.db.addFields(tableName, [field]);
    await this.flush();
  }

  async deleteFields(tableName: string, fieldNames: Array<string>) {
    await this.hydrateCurrentDatabase();
    this.db.deleteFields(tableName, fieldNames);
    await this.flush();
  }

  async deleteField(tableName: string, fieldName: string) {
    await this.hydrateCurrentDatabase();
    this.db.deleteFields(tableName, [fieldName]);
    await this.flush();
  }

  openCursor(
    tableName: string,
    joinType: JoinType,
    validateCursorData: (cursor: CustomCursor) => Promise<CursorResult>
  ) {
    return promise<CursorResult>(res => {
      let result: CursorRecordList = [];
      const tempTable = new TempTable();

      this.db.cursor(tableName, handleCursor.bind(this)).then(async () => {
        if (isLeftJoin(joinType)) {
          const finalCursor: CustomCursor = {
            tableName,
            tempTable,
            cursorValue: result
          };
          result = await validateCursorData(finalCursor);
        }
        // 判断是否有数据更新，更新后再 flush
        await this.flush();
        res(result);
      });
      async function handleCursor(this: Core, cursor: CursorCallBackValue) {
        const customCursor: CustomCursor = {
          tableName,
          tempTable,
          cursor
        };
        if (cursor) {
          if (!tempTable.size()) {
            tempTable.add({
              name: tableName,
              fields: this.db.objectStoreNames()
            });
          }

          if (isLeftJoin(joinType)) {
            result.push(cursor.result);
            return true;
          }
          customCursor.cursorValue = cursor.result;

          const data = await validateCursorData(customCursor);
          if (getLength(data)) {
            result = result.concat(data);
          }
        }
        return true;
      }
    });
  }
}

export default Core;
