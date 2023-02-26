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

// where field匹配操作符
export enum WHERE_FIELD_OPRATION {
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

export enum FIELD_TYPE_ENUM {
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
export enum JOIN_TYPE_ENUM {
  JOIN = 'join',
  CROSS_JOIN = 'cross join',
  INNER_JOIN = 'inner join',
  LEFT_JOIN = 'left join',
  LEFT_OUT_JOIN = 'left out join',
  RIGHT_JOIN = 'right join',
  RIGHT_OUT_JOIN = 'right out join'
}
