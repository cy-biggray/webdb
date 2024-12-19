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
export type ResultDDLType = {
  data: {
    type: ResultCode;
    result: IDBDatabase | undefined;
  };
  success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => any;
  promise: Promise<any>;
};

export type ResultDMLType = {
  data: {
    type: ResultCode;
    result: boolean;
    promise: Promise<any>;
  };
  success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => any;
  promise: Promise<any>;
};

export type ResultDQLType = {
  data: {
    type: ResultCode;
    result: Array<any>;
  };
  success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => any;
  promise: Promise<any>;
};

export type resultCollectType = ResultDDLType | ResultDMLType | ResultDQLType;

export enum WaitUpgrade {
  NONE = 1 << 1,
  WAIT = 1 << 2,
  DONE = 1 << 3
}
