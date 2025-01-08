import {
  InsertType,
  queryOptions,
  UpdateType,
  DeleteType,
  AcceptType,
  DataBase,
  Table,
  AlterTable
} from '../db';

// kv结构的
export interface KVDB {
  name: string;
  get(name: string): Promise<any>;
  set(k: string, v: any): Promise<any>;
  clear(): void;
}

export interface Common {
  suppoerMethods(): Array<string>; // 支持的方法列表
  isSupportMethod(name: string): boolean; // 判断方法是否可用
}

export abstract class AbstractKVDB implements Common {
  abstract name: string;
  abstract get(name: string): Promise<any>;
  abstract set(k: string, v: any): Promise<any>;
  abstract suppoerMethods(): Array<string>;
  abstract isSupportMethod(name: string): boolean;
  abstract clear(): void;
}

export interface BaseDatabaseProper {
  name: string;
  accept: AcceptType;
}

// 必须实现
export interface DB extends Common, BaseDatabaseProper {
  delDB(name: string): Promise<any>;
  createDB(options: any): Promise<any>;
  initDB(options: DataBase): Promise<any>;
  select(options: queryOptions): Promise<any>;
  insert(options: InsertType): Promise<any>;
  update(options: UpdateType): Promise<any>;
  del(options: DeleteType): Promise<any>;
  suppoerMethods(): Array<string>;
  existMethod(name: string): boolean;
  isSupportMethod(name: string): boolean;
}

// 可选的
export interface DbOptional {
  sql(sql: string): Promise<any>;
  useSize(): Promise<any>;
  residueSize(): Promise<any>;
}

// 必须要实现的抽象类
export abstract class AbstractDB implements DB {
  abstract name: string;
  abstract accept: AcceptType;
  abstract delDB(name: string): Promise<any>;
  abstract createDB(options: any): Promise<any>;
  abstract initDB(options: DataBase): Promise<any>;
  abstract select(options: queryOptions): Promise<any>;
  abstract insert(options: InsertType): Promise<any>;
  abstract update(options: UpdateType): Promise<any>;
  abstract del(options: DeleteType): Promise<any>;

  abstract createTable(table: Table, version?: number): Promise<any>;
  abstract alterTable(table: AlterTable, version?: number): Promise<any>;
  abstract dropTable(tableName: string, version?: number): Promise<any>;

  abstract suppoerMethods(): Array<string>;
  abstract existMethod(name: string): boolean;
  abstract isSupportMethod(name: string): boolean;
}

export abstract class AbstractDatabaseOptional
  extends AbstractDB
  implements DB
{
  abstract sql(sql: string): Promise<any>;
  abstract useSize(): Promise<any>;
  abstract residueSize(): Promise<any>;
  abstract storeNames?(): Array<string>;
  abstract version?(): string;
  abstract switchOrigin?(storeName: string): boolean;
  currentStoreName?: string;
}
