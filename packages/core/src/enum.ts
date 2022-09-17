export enum SUPPORT_CAPACITY {
  USE_SIZE = 'useSize',
  RESUDUE_SIZE = 'residueSize',
  DB_LIST = 'DBList',
  DEL_DB = 'delDB',
  CREATE_DB = 'createDB',
  UPDATE_DB = 'updateDB',
  OPEN_DB = 'openDB',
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
export enum VALID_RETURN_TYPE {
  UNDEF = 0, // 无参数
  PARAM = 1, // 有参数
  ERR = 2 // 异常
}
