import { AbstractDatabaseOptional } from '../implement';
import { TableFieldType } from '../common';
import { InsertTypeMeta } from './insert';
import { ResultData } from './storeDefine';

export interface TableFieldMeta {
  name: string;
  unique?: boolean;
  type?: TableFieldType;
  default?: any;
  auto?: boolean;
  autoIncrement?: boolean;
  notNull?: boolean;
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

export type TableDefine = Record<string, string>;
// tables:Array<Table> | {storeName:fieldInfo} eg: {tb1:'++id,name,age'}...
export interface DataBaseInfo {
  dname: string; // db name
  tables?: Array<Table> | TableDefine;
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

export type AlterTableTypeLiteralQuantity = 'add' | 'drop';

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
  // [key: string]: any;
  abstract get(name: string): Promise<any>;
  abstract set(name: string, v: InsertTypeMeta): Promise<any>;
  abstract createDB(options: DataBaseInfo): Promise<ResultData>;
  abstract createDB(db: string, fieldInfo: TableDefine): Promise<ResultData>;
  abstract createDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData>;

  abstract initDB(options: DataBaseInfo): Promise<ResultData>;
  abstract initDB(db: string, fieldInfo: TableDefine): Promise<ResultData>;
  abstract initDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData>;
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
