import { TableFieldType } from '@dswda/types';

export interface TableFieldMeta {
  name: string;
  primaryKey?: boolean;
  autoIncrement?: boolean;
  auto?: boolean; // 和autoIncrement一样
  unique?: boolean;
  type?: TableFieldType;

  notNull?: boolean;
  dataType?: string;
  default?: any;
  multiEntry?: boolean;
  enableSearch?: boolean;
  keyPath?: string[];
}

export interface Table {
  name: string;
  fields?: Array<TableFieldMeta>;
  primaryKey?: string;
  auto?: boolean; // 主键是否自动递增
}

export interface DataBase {
  dname: string; // db name
  tables?: Array<Table>;
  version?: number;
}

export enum AcceptType {
  SQL = 'sql',
  NORMAL = 'normal'
}

export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal'
}

export enum BuiltInStoreType {
  INDEXED_DB = 'indexeddb',
  LOCAL_DB = 'localdb'
}

export enum AlterTableType {
  ADD = 'add',
  DROP = 'drop',
  MODIFY = 'modify',
  CHANGE = 'change'
  // RENAME = 'rename'
}

export type AlterTableField = {
  action: AlterTableType;
  field: TableFieldMeta;
};
export type AlterTable = {
  name: string;
  actions: Array<AlterTableField>;
};

export type RenameTable = {
  oldName: string;
  name: string;
};

export * from './field';
export * from './join';
export * from './where';
export * from './insert';
export * from './select';
export * from './update';
export * from './delete';
