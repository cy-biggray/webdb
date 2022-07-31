export enum OperationType {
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
  DELETE = 'delete',
  QRY = 'qry',
  GET = 'get',
  SET = 'set',
  SQL = 'sql'
}

export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal',
  AUTO = 'auto' // TODO...
}
