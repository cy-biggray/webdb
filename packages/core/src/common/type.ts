export type TransformSQLOption = {
  type: string;
  parm: any;
};

export type FieldType =
  | 'STRING'
  | 'NUMBER'
  | 'CHAR'
  | 'VARCHAR'
  | 'TEXT'
  | 'INT'
  | 'SMALLINT'
  | 'BIGINT'
  | 'FLOAT'
  | 'DOUBLR'
  | 'DATE'
  | 'DATETIME';

export type JoinType =
  | 'JOIN'
  | 'CROSS JOIN'
  | 'INNER JOIN'
  | 'LEFY JOIN'
  | 'RIGHT JOIN';
