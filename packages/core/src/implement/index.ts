// kv结构的
export interface KVDB {
  name: string;
  get(): any;
  set(): any;
}

export abstract class AbstractKVDB implements KVDB {
  abstract name: string;
  abstract get(): any;
  abstract set(): any;
}

// 必须实现
export interface DB {
  name: string;
  delDb(): Promise<any>;
  createDb(): Promise<any>;
  openDb(): Promise<any>;
  initDB(): Promise<any>;
  select(): Promise<any>;
  insert(): Promise<any>;
  del(): Promise<any>;
  update(): Promise<any>;
  get(): Promise<any>;
  set(): Promise<any>;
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
  abstract delDb(): Promise<any>;
  abstract createDb(): Promise<any>;
  abstract openDb(): Promise<any>;
  abstract initDB(): Promise<any>;
  abstract select(): Promise<any>;
  abstract insert(): Promise<any>;
  abstract del(): Promise<any>;
  abstract update(): Promise<any>;
  abstract get(): Promise<any>;
  abstract set(): Promise<any>;
}

export abstract class AbstractDbOptional extends AbstractDB implements DB {
  abstract sql(): Promise<any>;
  abstract qry(): Promise<any>;
  abstract useSize(): Promise<any>;
  abstract residueSize(): Promise<any>;
  abstract updateDb(): Promise<any>;
}
