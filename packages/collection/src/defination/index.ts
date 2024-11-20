import { Table, TableFieldMeta } from '@dswda/types';

import { diffStore } from './utils';
import { storeList } from './collect';
import DataManager from '../DataManager';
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
export const addFields = (
  store: IDBObjectStore,
  fields: Array<TableFieldMeta>
) => {
  fields.forEach(field => {
    addField(store, field);
  });
};

/**
 * 添加列
 * @param store
 * @param field
 */
export const addField = (store: IDBObjectStore, field: TableFieldMeta) => {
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
  if (!DataManager.db) {
    return false;
  }
  const store = key
    ? DataManager.db.createObjectStore(name, { autoIncrement: !!auto })
    : DataManager.db.createObjectStore(name, {
        keyPath: key,
        autoIncrement: !!auto
      });
  addFields(store, fields as Array<TableFieldMeta>);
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
export * from './indexes';
export * from './range';
export * from './store';
