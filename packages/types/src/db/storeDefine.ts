/** @public */
export enum QRYType {
  INSERT = 'insert',
  DELETE = 'delete',
  UPDATE = 'update',
  SELECT = 'select',
  INIT_DB = 'initDB'
}

/** @public */
export enum IDBTransactionMode {
  READONLY = 'readonly',
  READWRITE = 'readwrite',
  VERSIONCHANGE = 'versionchange'
}

/** @public */
export enum ResultType {
  DDL = 'ddl',
  DML = 'dml',
  DQL = 'dql'
}

// 返回错误码， 后期慢慢补充
/** @public */
export enum ResultCode {
  SUCCESS = 0,
  ERROR = 1,
  UNKNOWN = -1
}

/** @public */
export type ResultData<R = unknown> = {
  type: ResultCode;
  result: R;
  [key: string]: unknown;
};
/** @public */
export interface BaseResult<R = unknown> {
  data: ResultData<R>;
  // success: <P>(options?: P) => unknown;
  error: <P>(options?: P, ...resetParam: Array<unknown>) => void;
  promise: Promise<unknown>;
}

/** @public */
export interface ResultDDL<R = unknown> extends BaseResult<R> {
  data: ResultData<R>;
  success: (options?: R) => void;
}

/** @public */
export type QueryResult<R = unknown> = Array<R>;

/** @public */
export type InsertResult = boolean;

/** @public */
export type UpdateResult<R = unknown> = Array<R>;

/** @public */
export type DeleteResult = boolean;

/** @public */
export interface ResultDML<R = unknown> extends BaseResult<R> {
  data: ResultData<R>;
  success: (options?: R) => void;
}

/** @public */
export type ResultInsert = ResultDML<InsertResult>;

/** @public */
export type ResultUpdate<R = unknown> = ResultDML<UpdateResult<R>>;

/** @public */
export type ResultDelete = ResultDML<DeleteResult>;

/** @public */
export interface ResultDQL<R = unknown> extends BaseResult<QueryResult<R>> {
  data: ResultData<QueryResult<R>>;
  success: (options?: QueryResult<R>) => void;
}

/** @public */
export type ResultCollect =
  | ResultDDL
  | ResultInsert
  | ResultUpdate
  | ResultDelete
  | ResultDQL;

/** @public */
export enum WaitUpgrade {
  NONE = 1 << 1,
  WAIT = 1 << 2,
  DONE = 1 << 3
}
