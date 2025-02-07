import {
  AbstractDatabaseOptional,
  InsertTypeMeta,
  TableFieldType
} from '@dswda/types';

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

// 内置数据表格
export interface InnerTable {
  name: string; // database name
  // fieldType: Record<string, TableFieldType>;
  fields?: Array<TableFieldMeta>;
}

export interface InnerDatabase extends DataBase {
  // tables: Array<InnerTable>;
  tables: Array<Table>;
}

export enum AcceptType {
  SQL = 'sql',
  STORE = 'normal'
}

export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal'
}

export enum BuiltInStore {
  INDEXED_DB = 'indexeddb',
  LOCAL_DB = 'localdb'
}

export enum AlterTableType {
  ADD = 'add',
  DROP = 'drop'
  // MODIFY = 'modify',  // 目前不支持
  // CHANGE = 'change'  // 目前不支持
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

export enum ChangeStructureType {
  'INNER' = 'inner', // 内置database
  'ALTER_TABLE' = 'alterTable', // 改变数据结构
  'INIT' = 'init', // 初始化数据结构，创建数据结构｜改变数据结构
  'DROP_TABLE' = 'dropTable', // drop table
  'CREATE_TABLE' = 'createTable' // create table
}

export type OpenDBSource<T> = {
  type: ChangeStructureType;
  source: T;
};

export type OpenDBSuccess<S = IDBDatabase> = {
  upgrade: Boolean;
  // result?: IDBDatabase;
  result?: S;
  databaseName: string;
  version: number;
};

export abstract class API extends AbstractDatabaseOptional {
  // eslint-disable-next-line no-undef
  // [key: string]: any;
  abstract get(name: string): Promise<any>;
  abstract set(name: string, v: InsertTypeMeta): Promise<any>;
}

export enum ReturnType {
  NONE = 0, // 无参数
  PARAM = 1, // 存在参数
  ERROR = 2 // 错误
}

// 返回结构
export type ReturnResult<T> = {
  type: ReturnType;
  data?: T;
  message?: string;
};

export * from './field';
export * from './join';
export * from './where';
export * from './insert';
export * from './select';
export * from './update';
export * from './delete';
export * from './storeDefine';
