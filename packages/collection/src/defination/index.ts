import { Table, FieldArray, FieldMeta } from '@webdb/core';
import { db } from '..';
import { diffStore } from './utils';
import { storeList } from './collect';
import { isArray } from '@webdb/shared';
import { IDBTransactionMode } from '../enum';
import { errHandle, warnHandle } from '../errHandle';

/**
 * 删除索引(在版本升级期间使用,那么就是删除索引必须升级版本)
 * @param store  store的实例
 * @param index 索引名称
 */
export const delIndex = (store: IDBObjectStore, index: string) => {
  store.deleteIndex(index);
};

/**
 * 添加列的集合
 * @param store
 * @param fields
 */
export const addFields = (store: IDBObjectStore, fields: FieldArray) => {
  fields.forEach(field => {
    addField(store, field);
  });
};

/**
 * 添加列
 * @param store
 * @param field
 */
export const addField = (store: IDBObjectStore, field: FieldMeta) => {
  const { name, unique } = field;
  store.createIndex(name, name, { unique: !!unique });
};

/**
 * 创建单个表
 * @param table
 * @returns
 */
export const createBaseStore = (table: Table) => {
  const diffTable = diffStore(table, storeList());
  if (!diffTable) {
    return;
  }
  const { name, fields, primaryKey, auto = false } = diffTable;
  const key: object | undefined = primaryKey
    ? { keyPath: primaryKey }
    : undefined;
  const store = key
    ? db.createObjectStore(name, { autoIncrement: !!auto })
    : db.createObjectStore(name, { keyPath: key, autoIncrement: !!auto });
  addFields(store, fields as FieldArray);
};

/**
 * 创建表集合
 * @param tables
 */
export const createStore = (tables: Array<Table>) => {
  tables.forEach(table => {
    createBaseStore(table as Table);
  });
};

export * from './collect';
export * from './transaction';
