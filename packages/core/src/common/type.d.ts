export type TO_SQL = {
  type: string;
  parm: any;
};

export type FIELD_TYPE =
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

export type JOIN_TYPE =
  | 'JOIN'
  | 'CROSS JOIN'
  | 'INNER JOIN'
  | 'LEFY JOIN'
  | 'RIGHT JOIN';
