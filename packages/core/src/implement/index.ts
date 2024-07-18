import { InsertType, SelectType } from 'packages/collection/src/operation';
import { ACCEPT_TYPE, DataBase } from '..';
import { TransformSQLOption } from '../common/type';
import { DeleteType, UpdateType } from '../common/valid';
import { SQLResponse } from '../transform/transform';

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

export abstract class AbstractKVDB implements KVDB, Common {
  abstract name: string;
  abstract get(name: string): Promise<any>;
  abstract set(k: string, v: any): Promise<any>;
  abstract suppoerMethods(): Array<string>;
  abstract isSupportMethod(name: string): boolean;
  abstract clear(): void;
}

export interface BaseDatabaseProper {
  name: string;
  accept: ACCEPT_TYPE;
}

// 必须实现
export interface DB extends Common, BaseDatabaseProper {
  // CommonConfig: { [key: string]: Function }; // 对外公共的配置
  delDb(name: string): Promise<any>;
  createDB(qry: any): Promise<any>;
  openDb(name: string, version: number): Promise<any>;
  initDB(qry: DataBase): Promise<any>;
  select(qry: SelectType | string): Promise<any>;
  insert(qry: InsertType): Promise<any>;
  update(qry: UpdateType): Promise<any>;
  delete(qry: DeleteType): Promise<any>;
  get(name: string): Promise<any>;
  set(k: string, v: any): Promise<any>;
  suppoerMethods(): Array<string>;
  existMethod(name: string): boolean;
  isSupportMethod(name: string): boolean;
}

// 可选的
export interface DbOptional {
  sql(sql: string): Promise<any>;
  // qry(): Promise<any>;
  useSize(): Promise<any>;
  residueSize(): Promise<any>;
  updateDb(qry: any): Promise<any>;
}

// 必须要实现的抽象类
export abstract class AbstractDB implements DB {
  abstract name: string;
  abstract accept: ACCEPT_TYPE;
  abstract delDb(name: string): Promise<any>;
  abstract createDB(qry: any): Promise<any>;
  abstract openDb(name: string, version: number): Promise<any>;
  abstract initDB(qry: DataBase): Promise<any>;
  abstract select(qry: SelectType | string): Promise<any>;
  abstract insert(qry: InsertType): Promise<any>;
  abstract update(qry: UpdateType): Promise<any>;
  abstract delete(qry: DeleteType): Promise<any>;

  abstract get(name: string): Promise<any>;
  abstract set(k: string, v: any): Promise<any>;

  abstract suppoerMethods(): Array<string>;
  abstract existMethod(name: string): boolean;
  abstract isSupportMethod(name: string): boolean;
}

export abstract class AbstractDatabaseOptional
  extends AbstractDB
  implements DB
{
  activeDB?: IDBDatabase;

  abstract sql(sql: string): Promise<any>;
  // abstract qry(): Promise<any>;
  abstract useSize(): Promise<any>;
  abstract residueSize(): Promise<any>;
  abstract updateDb(qry: any): Promise<any>;
  abstract toSql?(parm: TransformSQLOption): SQLResponse;
  abstract storeNames?(): Array<string>;
  abstract version?(): string;
  abstract switchOrigin?(storeName: string): boolean;
  currentStoreName?: string;
}
