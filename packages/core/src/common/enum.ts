import { getEnumValues } from '@webdb/shared';
import { AbstractDatabaseOptional } from '../implement';

export type ExtractKValueType<T> = {
  [K in keyof T as T[K] extends (...args: any[]) => any
    ? K
    : never]: T[K] extends (...args: any[]) => infer R ? R : never;
};
export type ExtractKey<T> = keyof ExtractKValueType<T>;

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
export type MethodOfextraKeyToKeyAndCamelCaseToSnakeCase =
  extraKeyToKeyAndCamelCaseToSnakeCase<extraKeyAsKey<AbstractDatabaseOptional>>;

export type collectionMethodNames = ExtractKey<AbstractDatabaseOptional>;
export enum SupportCapacity {
  USE_SIZE = 'useSize',
  RESUDUE_SIZE = 'residueSize',
  DB_LIST = 'DBList',
  DEL_DB = 'delDb',
  CREATE_DB = 'createDB',
  UPDATE_DB = 'updateDb',
  OPEN_DB = 'openDb',
  INIT_DB = 'initDB',
  SELECT = 'select', // select
  INSERT = 'insert',
  UPDATE = 'update',
  DELETE = 'del',
  QRY = 'qry',
  GET = 'get',
  SET = 'set',
  SQL = 'sql'
}

export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal',
  AUTO = 'auto'
}
// 删除参数的类型
export enum ParameterReturnType {
  UNDEF = 0, // 无参数
  PARAM = 1, // 有参数
  ERR = 2 // 异常
}

// where field匹配操作符
export enum WhereField {
  GREATER_THAN = '>',
  GREATER_THAN_EQUAL_TO = '>=',
  LESS_THAN = '<',
  LESS_THAN_EQUAL_TO = '<=',
  EQUAL = '=',
  BETWEEN = 'between',
  //  特殊匹配符,idb curson不支持;放到调度函数中单独处理
  NOT_EQUAL_TO = '!=',
  LIKE = 'like',
  IN = 'in'
}

export function isWhereFieldType(type: string) {
  return (getEnumValues(WhereField) as string[]).includes(type);
}

// where字段值是字符串时，产生的操作符  eg: where:{name:'> 1'}
export enum FieldStringOperation {
  '!=' = 'NOT_EQUAL_TO',
  'NOT_EQUAL_TO' = 'NOT_EQUAL_TO',
  'IN' = 'IN',
  'LIKE' = 'LIKE',
  'BETWEEN' = 'BETWEEN',
  '=' = 'EQUAL',
  'EQUAL' = 'EQUAL',
  '<=' = 'LESS_THAN_EQUAL_TO',
  'LESS_THAN_EQUAL_TO' = 'LESS_THAN_EQUAL_TO',
  '<' = 'LESS_THAN',
  'LESS_THAN' = 'LESS_THAN',
  '>=' = 'GREATER_THAN_EQUAL_TO',
  'GREATER_THAN_EQUAL_TO' = 'GREATER_THAN_EQUAL_TO',
  '>' = 'GREATER_THAN',
  'GREATER_THAN' = 'GREATER_THAN'
}

export enum FieldType {
  'string' = 'STRING',
  'number' = 'NUMBER',
  'char' = 'CHAR',
  'varchar' = 'VARCHAR',
  'text' = 'TEXT',
  'int' = 'INT',
  'smallint' = 'SMALLINT',
  'bigint' = 'BIGINT',
  'float' = 'FLOAT',
  'double' = 'DOUBLE',
  'date' = 'DATE',
  'datetime' = 'DATETIME'
}

// join类型
export enum JoinType {
  JOIN = 'join',
  CROSS_JOIN = 'cross join',
  INNER_JOIN = 'inner join',
  LEFT_JOIN = 'left join',
  LEFT_OUT_JOIN = 'left out join',
  RIGHT_JOIN = 'right join',
  RIGHT_OUT_JOIN = 'right out join'
}

export function isJoinType(type: string) {
  return (getEnumValues(JoinType) as string[]).includes(type);
}
