import { AbstractDatabaseOptional, AbstractDB } from './implement';

export type ExtractKValueType<T> = {
  [K in keyof T as T[K] extends (...args: any[]) => any
    ? K
    : never]: T[K] extends (...args: any[]) => infer R ? R : never;
};
export type ExtractAllKValueType<T> = {
  [K in keyof T as T[K] extends any ? K : never]: T[K] extends any
    ? T[K]
    : never;
};
export type ExtractKey<T> = keyof ExtractKValueType<T>;
export type ExtractNormalKey<T> = keyof {
  [K in keyof T]: T[K];
};

export type ExtractAllKey<T> = keyof ExtractAllKValueType<T>;

export type ExtractValue<T> = T extends { [K in keyof T]: infer R } ? R : never;

export type ExtractValueType<T> = ExtractValue<ExtractKValueType<T>>;
export type UnionToIntersection<U> = (
  U extends any ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never;
export type CamelCaseToSnakeCase<S extends string> =
  S extends `${infer First}${infer Rest}`
    ? First extends Uppercase<First>
      ? `_${First}${CamelCaseToSnakeCase<Rest>}`
      : `${Uppercase<First>}${CamelCaseToSnakeCase<Rest>}`
    : '';
export type extraKeyAsKey<T> = {
  [K in keyof T as T[K] extends (...args: any[]) => any ? K : never]: K;
};

export type extraKeyToKeyAndCamelCaseToSnakeCase<T> = {
  [K in keyof T as CamelCaseToSnakeCase<K extends string ? K : string>]: K;
};
export enum SupportCapacity {
  USE_SIZE = 'useSize',
  RESUDUE_SIZE = 'residueSize',
  DB_LIST = 'DBList',
  DEL_DB = 'delDB',
  CREATE_DB = 'createDB',
  UPDATE_DB = 'updateDb',
  OPEN_DB = 'openDb',
  INIT_DB = 'initDB',
  SELECT = 'select', // select
  INSERT = 'insert',
  UPDATE = 'update',
  DELETE = 'del',
  QRY = 'qry',
  // GET = 'get',
  // SET = 'set',
  SQL = 'sql',
  CREATE_TABLE = 'createTable', // 创建新的store
  ALTER_TABLE = 'alterTable', // 修改store
  DROP_TABLE = 'dropTable' // 修改store
}

export type MethodOfextraKeyToKeyAndCamelCaseToSnakeCase =
  extraKeyToKeyAndCamelCaseToSnakeCase<extraKeyAsKey<AbstractDatabaseOptional>>;

// export type collectionMethod = ExtractKey<AbstractDatabaseOptional>;
export type collectionMethod = ExtractKey<AbstractDB>;
