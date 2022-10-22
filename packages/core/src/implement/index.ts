import { ACCEPT_TYPE } from '..';

// kv结构的
export interface KVDB {
  name: string;
  get(name: string): Promise<Array<any>>;
  set(parm: { k: string; v: unknown }): boolean;
  clear(): void;
}

export interface Common {
  suppoerMethods(): Array<string>; // 支持的方法列表
  isSupportMethod(name: string): boolean; // 判断方法是否可用
}

export abstract class AbstractKVDB implements KVDB, Common {
  abstract name: string;
  abstract get(name: string): Promise<Array<any>>;
  abstract set(parm: { k: any; v: any }): boolean;
  abstract suppoerMethods(): Array<string>;
  abstract isSupportMethod(name: string): boolean;
  abstract clear(): void;
}

// 必须实现
export interface DB extends Common {
  // CommonConfig: { [key: string]: Function }; // 对外公共的配置
  name: string;
  accept: ACCEPT_TYPE;
  delDb(): Promise<any>;
  createDb(): Promise<any>;
  openDb(): Promise<any>;
  initDB(): Promise<any>;
  select(): Promise<any>;
  insert(): Promise<any>;
  del(): Promise<any>;
  update(): Promise<any>;
  get(name: string): Promise<Array<any>>;
  set(k: any, v: any): boolean;
}

// 可选的
export interface DbOptional {
  sql(): Promise<any>;
  qry(): Promise<any>;
  useSize(): Promise<any>;
  residueSize(): Promise<any>;
  updateDb(): Promise<any>;
}

// 必须要实现的抽象类
export abstract class AbstractDB implements DB {
  abstract name: string;
  abstract accept: ACCEPT_TYPE;
  abstract isSupportMethod(): boolean;
  abstract delDb(): Promise<any>;
  abstract createDb(): Promise<any>;
  abstract openDb(): Promise<any>;
  abstract initDB(): Promise<any>;
  abstract select(): Promise<any>;
  abstract insert(): Promise<any>;
  abstract del(): Promise<any>;
  abstract update(): Promise<any>;
  abstract get(name: string): Promise<Array<any>>;
  abstract set(parm: { k: any; v: any }): boolean;
  abstract suppoerMethods(): Array<string>;
  abstract existMethod(name: string): boolean;
}

export abstract class AbstractDbOptional extends AbstractDB implements DB {
  abstract sql(): Promise<any>;
  abstract qry(): Promise<any>;
  abstract useSize(): Promise<any>;
  abstract residueSize(): Promise<any>;
  abstract updateDb(): Promise<any>;
}
