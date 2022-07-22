import { Table, FieldArray, FieldMeta } from '@webdb/core';
import { db } from '.';

// 清除store和索引
export const clear = (store: IDBObjectStore): IDBRequest => {
  return store.clear();
};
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
export const createBaseStore = (table: Table) => {
  const { name, fields, primaryKey } = table;
  const key: object | undefined = primaryKey
    ? { keyPath: primaryKey }
    : undefined;
  // 判断是否存在store
  // if(isExistTable(db,table))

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
