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
export type ResultData<R = any> = {
  type: ResultCode;
  result: R;
  [key: string]: any;
};
/** @public */
export interface BaseResult {
  data: ResultData;
  // success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => void;
  promise: Promise<any>;
}

/** @public */
export interface ResultDDL extends BaseResult {
  data: ResultData<any>;
  success: (options?: any) => void;
}

/** @public */
export interface ResultDML extends BaseResult {
  data: ResultData<boolean>;
  success: (options?: boolean) => void;
}

/** @public */
export interface ResultDQL extends BaseResult {
  data: ResultData<Array<any>>;
  success: (options?: Array<any>) => void;
}

/** @public */
export type ResultCollect = ResultDDL | ResultDML | ResultDQL;

/** @public */
export enum WaitUpgrade {
  NONE = 1 << 1,
  WAIT = 1 << 2,
  DONE = 1 << 3
}
