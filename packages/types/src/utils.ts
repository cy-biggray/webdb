import { AbstractDatabaseOptional, AbstractDB } from './implement';

/** @public */
export type ExtractKValueType<T> = {
  [K in keyof T as T[K] extends (...args: Array<never>) => unknown
    ? K
    : never]: T[K] extends (...args: Array<never>) => infer R ? R : never;
};
/** @public */
export type ExtractAllKValueType<T> = {
  [K in keyof T as T[K] extends unknown ? K : never]: T[K] extends unknown
    ? T[K]
    : never;
};
/** @public */
export type ExtractKey<T> = keyof ExtractKValueType<T>;
/** @public */
export type ExtractNormalKey<T> = keyof {
  [K in keyof T]: T[K];
};

/** @public */
export type ExtractAllKey<T> = keyof ExtractAllKValueType<T>;

/** @public */
export type ExtractValue<T> = T extends { [K in keyof T]: infer R } ? R : never;

/** @public */
export type ExtractValueType<T> = ExtractValue<ExtractKValueType<T>>;
/** @public */
export type UnionToIntersection<U> = (
  U extends unknown ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never;
/** @public */
export type CamelCaseToSnakeCase<S extends string> =
  S extends `${infer First}${infer Rest}`
    ? First extends Uppercase<First>
      ? `_${First}${CamelCaseToSnakeCase<Rest>}`
      : `${Uppercase<First>}${CamelCaseToSnakeCase<Rest>}`
    : '';
/** @public */
export type extraKeyAsKey<T> = {
  [K in keyof T as T[K] extends (...args: Array<never>) => unknown
    ? K
    : never]: K;
};

/** @public */
export type extraKeyToKeyAndCamelCaseToSnakeCase<T> = {
  [K in keyof T as CamelCaseToSnakeCase<K extends string ? K : string>]: K;
};
/** @public */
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

/** @public */
export type MethodOfextraKeyToKeyAndCamelCaseToSnakeCase =
  extraKeyToKeyAndCamelCaseToSnakeCase<extraKeyAsKey<AbstractDatabaseOptional>>;

// export type collectionMethod = ExtractKey<AbstractDatabaseOptional>;
/** @public */
export type collectionMethod = ExtractKey<AbstractDB>;
