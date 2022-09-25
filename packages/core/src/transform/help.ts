import { isObject } from '@webdb/shared';
import { jointSql } from '@webdb/sql';
import { Field } from '../constructor';

import { CREATE_DATABASE } from './sql';

export function createDBSql(dbname: string): string {
  if (!dbname) return '';
  return jointSql(CREATE_DATABASE, `\`${dbname}\``).replace(/['"]/g, '');
}

export function validField(field: Field) {
  return isObject(field) || field.name;
}
