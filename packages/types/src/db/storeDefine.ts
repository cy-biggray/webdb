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
export interface ResultDDL extends BaseResult<unknown> {
  data: ResultData<unknown>;
  success: (options?: unknown) => void;
}

/** @public */
export type DMLResult = boolean | Array<unknown>;

/** @public */
export interface ResultDML extends BaseResult<DMLResult> {
  data: ResultData<DMLResult>;
  success: (options?: DMLResult) => void;
}

/** @public */
export interface ResultDQL extends BaseResult<Array<unknown>> {
  data: ResultData<Array<unknown>>;
  success: (options?: Array<unknown>) => void;
}

/** @public */
export type ResultCollect = ResultDDL | ResultDML | ResultDQL;

/** @public */
export enum WaitUpgrade {
  NONE = 1 << 1,
  WAIT = 1 << 2,
  DONE = 1 << 3
}
