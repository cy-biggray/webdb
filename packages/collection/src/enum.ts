export enum QRYType {
  INSERT = 'insert',
  DELETE = 'delete',
  UPDATE = 'update',
  SELECT = 'select',
  INIT_DB = 'initDB'
}

export enum IDBTransactionMode {
  READONLY = 'readonly',
  READWRITE = 'readwrite',
  VERSIONCHANGE = 'versionchange'
}

export enum ResultType {
  DDL = 'ddl',
  DML = 'dml',
  DQL = 'dql'
}

// 返回错误码， 后期慢慢补充
export enum ResultCode {
  SUCCESS = 0,
  ERROR = 1
}

// 请求参数类型
export enum RequestParameterReturnType {
  UNDEF = 0, // 无参数
  PARAM = 1, // 有参数
  ERR = 2 // 异常
}
