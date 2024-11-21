// web field type
export enum FieldType {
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

export type Field = {
  name: string;
  as?: string;
};

export type FieldMeta = {
  alias?: string;
  value?: string;
};
