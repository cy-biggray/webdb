import { isNum, isString } from '@dswda/shared';
import { CREATE_DATABASE } from './sql';

export type SqlInterpolationValue = unknown;

export function jointSql(
  sql: string,
  ...parm: Array<SqlInterpolationValue>
): string;

/**
 * 动态拼接sql
 * eg: jointSql('select * from t1 where a=? and b=?',1,'2')
 * return 'select * from tb1 where a=1 and b="2"'
 * @returns  sql str
 */
export function jointSql(
  sql = '',
  ...params: Array<SqlInterpolationValue>
): string {
  if (!sql) return '';
  if (!params.length) return sql;
  const str = sql;
  if (!str.trim()) return '';
  let index = 0;
  return str.replace(/(?<!(['"]\s?))\?/gi, function () {
    const meta = params[index];
    let value: unknown;
    if (isNum(meta)) {
      value = meta;
    } else if (isString(meta)) {
      value = `"${meta}"`;
    } else {
      value = meta;
    }
    index++;
    return String(value);
  });
}

export function createDBSql(dbname: string): string {
  if (!dbname) return '';
  return jointSql(CREATE_DATABASE, `\`${dbname}\``).replace(/['"]/g, '');
}
