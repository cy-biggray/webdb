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
  OpenDBSuccess,
  StorageSizeResult,
  SqlResult,
  TableMutationResult,
  DatabaseDeleteResult,
  KVGetResult,
  KVSetResult
} from '../db';

// kv结构的
/** @public */
export interface KVDB {
  name: string;
  get<R = unknown>(name: string): Promise<ResultData<KVGetResult<R>>>;
  set(k: string, v: unknown): Promise<ResultData<KVSetResult>>;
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
  abstract get<R = unknown>(name: string): Promise<ResultData<KVGetResult<R>>>;
  abstract set(k: string, v: unknown): Promise<ResultData<KVSetResult>>;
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
  delDB(name: string): Promise<ResultData<DatabaseDeleteResult>>;
  createDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  select<R = unknown>(
    options: QueryOptions
  ): Promise<ResultData<QueryResult<R>>>;
  insert(options: InsertType): Promise<ResultData<InsertResult>>;
  update<R = unknown>(
    options: UpdateType
  ): Promise<ResultData<UpdateResult<R>>>;
  del(options: DeleteType): Promise<ResultData<DeleteResult>>;
  supportMethods(): Array<string>;
  existMethod(name: string): boolean;
  isSupportMethod(name: string): boolean;
}

// 可选的
/** @public */
export interface DbOptional {
  sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>>;
  useSize(): Promise<ResultData<StorageSizeResult>>;
  residueSize(): Promise<ResultData<StorageSizeResult>>;
}

// 必须要实现的抽象类
/** @public */
export abstract class AbstractDB implements DB {
  abstract name: string;
  abstract accept: AcceptType;
  abstract delDB(name: string): Promise<ResultData<DatabaseDeleteResult>>;
  abstract createDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  abstract initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>>;
  abstract select<R = unknown>(
    options: QueryOptions
  ): Promise<ResultData<QueryResult<R>>>;

  abstract insert(options: InsertType): Promise<ResultData<InsertResult>>;

  abstract update<R = unknown>(
    options: UpdateType
  ): Promise<ResultData<UpdateResult<R>>>;

  abstract del(options: DeleteType): Promise<ResultData<DeleteResult>>;

  abstract createTable(
    table: Table,
    version?: number
  ): Promise<ResultData<TableMutationResult>>;

  abstract alterTable(
    table: AlterTable,
    version?: number
  ): Promise<ResultData<TableMutationResult>>;

  abstract dropTable(
    tableName: string,
    version?: number
  ): Promise<ResultData<TableMutationResult>>;

  abstract supportMethods(): Array<string>;
  abstract existMethod(name: string): boolean;
  abstract isSupportMethod(name: string): boolean;
  abstract sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>>;
  abstract useSize(): Promise<ResultData<StorageSizeResult>>;
  abstract residueSize(): Promise<ResultData<StorageSizeResult>>;
}

/** @public */
export abstract class AbstractDatabaseOptional
  extends AbstractDB
  implements DB
{
  abstract sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>>;
  abstract useSize(): Promise<ResultData<StorageSizeResult>>;
  abstract residueSize(): Promise<ResultData<StorageSizeResult>>;
  abstract storeNames?(): Array<string>;
  abstract switchOrigin?(storeName: string): boolean;
  currentStoreName?: string;
}
