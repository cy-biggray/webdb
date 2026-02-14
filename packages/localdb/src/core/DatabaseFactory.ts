import {
  def,
  error,
  hasOwn,
  isFunction,
  isObject,
  promise
} from '@dswda/shared';
import { TableFieldMeta } from '@dswda/types';
import { CoreData, CoreDataTables, CoreDataTablesStore, Engine } from './types';
import { createStore } from './store';
import DatabaseFactoryInterface from './DatabaseFactoryInterface';

export type CursorCallBackValue = {
  result: Record<string, unknown>;
  delete: () => void;
  update: (value: Record<string, unknown>) => void;
  break: () => void;
};

export type CursorCallBack = (value: CursorCallBackValue) => Promise<boolean>;
type DatabaseRow = Record<string, unknown>;

class DatabaseFactory implements DatabaseFactoryInterface {
  storeNameMap: Map<string, CoreDataTablesStore> = new Map();
  databaseName = ''; // active database name
  value: CoreData | null = null;
  engine: Engine = Engine.LOCAL;
  createStore!: typeof createStore;
  cursor!: (
    tableName: string,
    cb: (value: CursorCallBackValue) => Promise<boolean>
  ) => Promise<unknown>;

  constructor(databaseName?: string, value?: CoreData | null) {
    if (databaseName) {
      this.databaseName = databaseName;
      value && (this.value = value);
      this.loadDatabaseSource();
    }
  }

  has() {
    return !!this.databaseName;
  }

  //   value: JSON.stringify(CoreData)
  initData(name: string, value: CoreData | null, resetLoad: boolean) {
    this.databaseName = name;
    this.value = value;
    if (resetLoad) {
      this.loadDatabaseSource();
    }
  }

  setData(value: CoreDataTables) {
    if (!isObject(this.value)) {
      error('The data structure is abnormal or maliciously modified');
      return false;
    }
    this.value!.tables = value;
  }

  setVersion(version: number) {
    if (!isObject(this.value)) {
      error('The data structure is abnormal or maliciously modified');
      return false;
    }
    this.value!.version = version;
  }

  //   value:JSON.stringify(CoreData)
  setValue(value: CoreData) {
    if (!this.databaseName) {
      error('The database name was not found!');
      return false;
    }
    this.value = value;
  }

  loadDatabaseSource() {
    this.storeNameMap.clear();
    const tables = this.tables();
    if (!tables || !isObject(tables)) {
      return false;
    }
    for (const key in tables) {
      if (!hasOwn(tables, key)) {
        continue;
      }
      const table = tables[key];
      this.storeNameMap.set(key, table);
    }
  }

  tables(): CoreDataTables | null {
    if (!this.databaseName) return null;
    if (!this.value) return null;
    return this.value.tables;
  }

  getTable(tableName: string) {
    if (!tableName) return null;
    const tables = this.tables();
    if (!tables) return null;
    return tables[tableName] || null;
  }

  version(): number {
    if (!this.databaseName) return -1;
    if (!this.value) return -1;
    return this.value?.version;
  }

  name(): string {
    return this.databaseName;
  }

  objectStoreNames(): Array<string> {
    const keys = this.storeNameMap.keys();
    const list = [];
    for (const key of keys) {
      list.push(key);
    }
    return list;
  }

  hasStore(storeName: string): boolean {
    const names = this.objectStoreNames();
    if (!names.length) {
      return false;
    }
    return names.indexOf(storeName) > -1;
  }

  dropTables(tableNames: Array<string>) {
    if (!tableNames.length) return true;
    const tabM = new Map();
    tableNames.forEach(name => tabM.set(name, name));
    const tables = this.tables();
    if (!tables || !isObject(tables)) return true;
    for (let len = tableNames.length - 1; len >= 0; len--) {
      const name = tableNames[len];
      if (tables[name]) {
        delete tables[name];
      }
    }
    this.loadDatabaseSource();
  }

  addFields(tableName: string, fieldNames: Array<TableFieldMeta>) {
    if (!this.storeNameMap.has(tableName)) {
      error('No store found, name:' + tableName);
      return false;
    }
    const result = this.getTable(tableName);
    if (!result) {
      // 需要提示？
      return true;
    }
    const { fields } = result;
    if (!fields) return false;
    fieldNames.forEach(meta => {
      if (!meta.name || hasOwn(fields, meta.name)) {
        return;
      }
      fields[meta.name] = JSON.stringify(meta.name);
    });
  }

  deleteFields(tableName: string, fieldNames: Array<string>) {
    if (!this.storeNameMap.has(tableName)) {
      error('No store found, name:' + tableName);
      return false;
    }
    const result = this.getTable(tableName);
    if (!result) {
      // 需要提示？
      return true;
    }
    const { fields } = result;
    if (!fields) return false;
    fieldNames.forEach(name => {
      if (!hasOwn(fields, name)) {
        return;
      }
      delete fields[name];
    });
  }

  insert(tableName: string, values: Array<DatabaseRow>) {
    if (!this.storeNameMap.has(tableName)) {
      error('No store found, name:' + tableName);
      return false;
    }
    const result = this.getTable(tableName);
    if (!result) {
      // 需要提示？
      return true;
    }
    const { fields, data, init } = result;
    if (!init || !Number(init)) {
      result.init = 0;
    }

    if (!fields) return false;
    for (let index = 0; index < values.length; index++) {
      const value = values[index];
      data[result.init++] = value;
    }
    return true;
  }

  select(tableName: string) {
    const datas: Array<DatabaseRow> = [];
    this.cursor(tableName, async value => {
      datas.push(value.result);
      return false;
    });
    return datas;
  }

  clear(tableName: string) {
    if (!this.storeNameMap.has(tableName)) {
      error('No store found, name:' + tableName);
      return false;
    }
    const result = this.getTable(tableName);
    if (!result) {
      // 需要提示？
      return true;
    }
    result.data = {};
    return true;
  }
}
DatabaseFactory.prototype.createStore = createStore;
DatabaseFactory.prototype.cursor = cursor;

function cursor(
  this: DatabaseFactory,
  tableName: string,
  cb: CursorCallBack
): Promise<boolean> {
  return promise(async (res, rej) => {
    if (!this.storeNameMap.has(tableName)) {
      error('No store found, name:' + tableName);
      return rej(false);
    }
    const result = this.getTable(tableName);
    if (!result) {
      return res(true);
    }

    const { data } = result;
    if (!data || !isObject(data)) return false;
    let shouldBreak = false;
    for (const key in data) {
      if (shouldBreak) {
        break;
      }
      if (!hasOwn(data, key)) {
        continue;
      }
      const value = data[key];
      if (!isFunction(cb)) return true;
      const cursorValue: CursorCallBackValue = {
        result: value,
        delete: deleteRow(key),
        update: updateRow(key),
        break: processBreak
      };
      defineDef(cursorValue, key);
      await cb(cursorValue);
    }
    return res(true);

    function deleteRow(key: string) {
      return function () {
        delete data[key];
      };
    }

    function updateRow(key: string) {
      return function (value: DatabaseRow) {
        data[key] = value;
      };
    }
    function processBreak() {
      shouldBreak = true;
    }

    function defineDef(cursorValue: object, key: string) {
      def(cursorValue, 'delete', deleteRow(key));
      def(cursorValue, 'update', updateRow(key));
      def(cursorValue, 'break', processBreak);
    }
  });
}

export default DatabaseFactory;
