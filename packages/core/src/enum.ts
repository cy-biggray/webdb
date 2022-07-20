export enum OperationType {
  USE_SIZE = 1,
  UN_USE_SIZE = 2,
  DB_LIST = 3,
  DEL_DB = 4,
  CREATE_DB = 5,
  UPDATE_DB = 6,
  OPEN_DB = 7,
  INIT_DB = 8,
  SELE = 9,
  INSERT = 10,
  UPDATE = 11,
  DELETE = 12,
  QRY = 13,
  GET = 14,
  SET = 15,
  SQL = 16
}

export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal',
  AUTO = 'auto' // TODO...
}
