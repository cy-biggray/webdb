// export type TableFieldType =
//   | 'STRING'
//   | 'NUMBER'
//   | 'CHAR'
//   | 'VARCHAR'
//   | 'TEXT'
//   | 'INT'
//   | 'SMALLINT'
//   | 'BIGINT'
//   | 'FLOAT'
//   | 'DOUBLR'
//   | 'DATE'
//   | 'DATETIME';

// 字段类型 默认:any. 仅对现有插入的数据校验。

export enum TableFieldType {
  OBJECT = 'object',
  ARRAY = 'array',
  DATE = 'date',
  BLOB = 'blob',
  FILE = 'file',
  ARRAY_BUFFER = 'arraybuffer',
  TYPEDA_ARRAY = 'typedaarray',
  MAP = 'map',
  SET = 'set',
  NUMBER = 'number',
  STRING = 'string',
  BOOLEAN = 'boolean',
  UNDEFINED = 'undefined',
  SYMBOL = 'symbol',
  NULL = 'null',
  BIG_INT = 'bigint',
  ANY = 'any'
}
