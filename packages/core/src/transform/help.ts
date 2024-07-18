import { isObject } from '@webdb/shared';
import { jointSql } from '@webdb/sql';

import { CREATE_DATABASE } from './sql';

export function createDBSql(dbname: string): string {
  if (!dbname) return '';
  return jointSql(CREATE_DATABASE, `\`${dbname}\``).replace(/['"]/g, '');
}
