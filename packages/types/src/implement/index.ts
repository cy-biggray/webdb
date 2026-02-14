import {
  InsertType,
  QueryOptions,
  QueryResult,
  UpdateType,
  DeleteType,
  AcceptType,
  DataBase,
  Table,
  AlterTable,
  ResultData,
  InsertResult,
  UpdateResult,
  DeleteResult,
  OpenDBSuccess
} from '../db';

// kv结构的
/** @public */
export interface KVDB {
  name: string;
  get(name: string): Promise<ResultData>;
  set(k: string, v: any): Promise<ResultData>;
  clear(): void;
}

/** @public */
export interface Common {
  /** 支持的方法列表 */
  supportMethods(): Array<string>;
  /** 判断方法是否可用 */
  isSupportMethod(name: string): boolean;
}

/** @public */
export abstract class AbstractKVDB implements Common {
  abstract name: string;
  abstract get(name: string): Promise<ResultData>;
  abstract set(k: string, v: any): Promise<ResultData>;
  abstract supportMethods(): Array<string>;
  abstract isSupportMethod(name: string): boolean;
  abstract clear(): void;
}

/** @public */
export interface BaseDatabaseProper {
  name: string;
  accept: AcceptType;
}

// 必须实现
/** @public */
export interface DB extends Common, BaseDatabaseProper {
  delDB(name: string): Promise<ResultData>;
  createDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  select(options: QueryOptions): Promise<ResultData<QueryResult>>;
  insert(options: InsertType): Promise<ResultData<InsertResult>>;
  update(options: UpdateType): Promise<ResultData<UpdateResult>>;
  del(options: DeleteType): Promise<ResultData<DeleteResult>>;
  supportMethods(): Array<string>;
  existMethod(name: string): boolean;
  isSupportMethod(name: string): boolean;
}

// 可选的
/** @public */
export interface DbOptional {
  sql(sql: string): Promise<ResultData>;
  useSize(): Promise<ResultData>;
  residueSize(): Promise<ResultData>;
}

// 必须要实现的抽象类
/** @public */
export abstract class AbstractDB implements DB {
  abstract name: string;
  abstract accept: AcceptType;
  abstract delDB(name: string): Promise<ResultData>;
  abstract createDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  abstract initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  abstract select(options: QueryOptions): Promise<ResultData<QueryResult>>;
  abstract insert(options: InsertType): Promise<ResultData<InsertResult>>;
  abstract update(options: UpdateType): Promise<ResultData<UpdateResult>>;
  abstract del(options: DeleteType): Promise<ResultData<DeleteResult>>;

  abstract createTable(table: Table, version?: number): Promise<ResultData>;
  abstract alterTable(table: AlterTable, version?: number): Promise<ResultData>;
  abstract dropTable(tableName: string, version?: number): Promise<ResultData>;

  abstract supportMethods(): Array<string>;
  abstract existMethod(name: string): boolean;
  abstract isSupportMethod(name: string): boolean;
  abstract sql(sql: string): Promise<ResultData>;
  abstract useSize(): Promise<ResultData>;
  abstract residueSize(): Promise<ResultData>;
}

/** @public */
export abstract class AbstractDatabaseOptional
  extends AbstractDB
  implements DB
{
  abstract sql(sql: string): Promise<ResultData>;
  abstract useSize(): Promise<ResultData>;
  abstract residueSize(): Promise<ResultData>;
  abstract storeNames?(): Array<string>;
  abstract switchOrigin?(storeName: string): boolean;
  currentStoreName?: string;
}
