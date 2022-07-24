import { Table, FieldArray, FieldMeta } from '@webdb/core';
import { db } from '.';

export function closeDB() {
  db.close();
}
export function delDB(dbName: string) {
  db.deleteObjectStore(dbName);
}
export const dbName = () => {
  return db.name;
};
export function storeList() {
  return db.objectStoreNames;
}

export function dbVersion() {
  return db.version;
}

// 清除store和索引
function clear(store: IDBObjectStore): IDBRequest {
  return store.clear();
}
export const storeCount = (store: IDBObjectStore): IDBRequest => {
  return store.count();
};
/**
 * 删除索引(在版本升级期间使用,那么就是删除索引必须升级版本)
 * @param store  store的实例
 * @param index 索引名称
 */
export const delIndex = (store: IDBObjectStore, index: string) => {
  store.deleteIndex(index);
};
export const addFields = (store: IDBObjectStore, fields: FieldArray) => {
  fields.forEach(field => {
    addField(store, field);
  });
};
export const addField = (store: IDBObjectStore, field: FieldMeta) => {
  const { name, unique } = field;
  store.createIndex(name, name, { unique: !!unique });
};
export const diffStore = (table: Table, db?: IDBDatabase) => {
  console.log('lxh---table::', table, db);
};
export const createBaseStore = (table: Table) => {
  const { name, fields, primaryKey } = table;
  const key: object | undefined = primaryKey
    ? { keyPath: primaryKey }
    : undefined;
  // 判断是否存在store
  // if(isExistTable(db,table))
  diffStore(table, db);

  const store = key
    ? db.createObjectStore(name)
    : db.createObjectStore(name, { keyPath: key });
  addFields(store, fields as FieldArray);
};
export const createStore = (tables: Array<Table>) => {
  tables.forEach(table => {
    createBaseStore(table as Table);
  });
};

export function createTransition() {}
