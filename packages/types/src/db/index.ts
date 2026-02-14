import { AbstractDatabaseOptional } from '../implement';
import { TableFieldType } from '../common';
import { InsertTypeMeta } from './insert';
import { InsertResult, QueryResult, ResultData } from './storeDefine';

/** @public */
export interface TableFieldMeta {
  name: string;
  unique?: boolean;
  type?: TableFieldType;
  default?: any;
  auto?: boolean;
  autoIncrement?: boolean;
  notNull?: boolean;
}

/** @public */
export interface Table {
  name: string;
  fields?: Array<TableFieldMeta>;
  primaryKey?: string;
  auto?: boolean; // 主键是否自动递增
}

/** @public */
export interface DataBase {
  dname: string; // db name
  tables?: Array<Table>;
  version?: number;
}

/** @public */
export type TableDefine = Record<string, string>;
// tables:Array<Table> | {storeName:fieldInfo} eg: {tb1:'++id,name,age'}...
/** @public */
export interface DataBaseInfo {
  dname: string; // db name
  tables?: Array<Table> | TableDefine;
  version?: number;
}

// 内置数据表格
/** @public */
export interface InnerTable {
  name: string; // database name
  // fieldType: Record<string, TableFieldType>;
  fields?: Array<TableFieldMeta>;
}

/** @public */
export interface InnerDatabase extends DataBase {
  // tables: Array<InnerTable>;
  tables: Array<Table>;
}

/** @public */
export enum AcceptType {
  SQL = 'sql',
  STORE = 'normal'
}

/** @public */
export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal'
}

/** @public */
export enum BuiltInStore {
  INDEXED_DB = 'indexeddb',
  LOCAL_DB = 'localdb'
}

/** @public */
export enum AlterTableType {
  ADD = 'add',
  DROP = 'drop'
  // MODIFY = 'modify',  // 目前不支持
  // CHANGE = 'change'  // 目前不支持
  // RENAME = 'rename'
}

/** @public */
export type AlterTableTypeLiteralQuantity = 'add' | 'drop';

/** @public */
export type AlterTableField = {
  action: AlterTableType;
  field: TableFieldMeta;
};
/** @public */
export type AlterTable = {
  name: string;
  actions: Array<AlterTableField>;
};

/** @public */
export type RenameTable = {
  oldName: string;
  name: string;
};

/** @public */
export enum ChangeStructureType {
  'INNER' = 'inner', // 内置database
  'ALTER_TABLE' = 'alterTable', // 改变数据结构
  'INIT' = 'init', // 初始化数据结构，创建数据结构｜改变数据结构
  'DROP_TABLE' = 'dropTable', // drop table
  'CREATE_TABLE' = 'createTable' // create table
}

/** @public */
export type OpenDBSource<T> = {
  type: ChangeStructureType;
  source: T;
};

/** @public */
export type OpenDBSuccess<S = IDBDatabase> = {
  upgrade: Boolean;
  // result?: IDBDatabase;
  result?: S;
  databaseName: string;
  version: number;
};

/** @public */
export type TableMutationResult<S = IDBDatabase> = OpenDBSuccess<S>;

/** @public */
export type StorageSize = {
  unit: string;
  value: number;
};

/** @public */
export type StorageSizeResult = Array<StorageSize>;

/** @public */
export type SqlResult<R = unknown> = R;

/** @public */
export type DatabaseDeleteResult = boolean;

/** @public */
export type KVGetResult<R = unknown> = R | null | undefined;

/** @public */
export type KVSetResult = boolean;

/** @public */
export abstract class API extends AbstractDatabaseOptional {
  // [key: string]: any;
  abstract get(name: string): Promise<ResultData<QueryResult>>;
  abstract set(
    name: string,
    v: InsertTypeMeta
  ): Promise<ResultData<InsertResult>>;

  abstract delDB(name: string): Promise<ResultData<DatabaseDeleteResult>>;
  abstract createDB(options: DataBaseInfo): Promise<ResultData<OpenDBSuccess>>;
  abstract createDB(
    db: string,
    fieldInfo: TableDefine
  ): Promise<ResultData<OpenDBSuccess>>;

  abstract createDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData<OpenDBSuccess>>;

  abstract initDB(options: DataBaseInfo): Promise<ResultData<OpenDBSuccess>>;
  abstract initDB(
    db: string,
    fieldInfo: TableDefine
  ): Promise<ResultData<OpenDBSuccess>>;

  abstract initDB(
    db: string,
    fieldInfo: TableDefine,
    version: number
  ): Promise<ResultData<OpenDBSuccess>>;
}

/** @public */
export enum ReturnType {
  NONE = 0, // 无参数
  PARAM = 1, // 存在参数
  ERROR = 2 // 错误
}

// 返回结构
/** @public */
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
