import { isNum, isString } from '@webdb/shared';
import { CREATE_DATABASE } from './sql';

export function jointSql(sql: string, ...parm: any): string;

/**
 * 动态拼接sql
 * eg: jointSql('select * from t1 where a=? and b=?',1,'2')
 * return 'select * from tb1 where a=1 and b="2"'
 * @returns  sql str
 */
export function jointSql() {
  // eslint-disable-next-line prefer-rest-params
  const params = Array.prototype.slice.call(arguments);
  if (!params.length) return '';
  if (params.length === 1) return params[0];
  const str = params.shift();
  if (!str.trim()) return '';
  let index = 0;
  return str.replace(/(?<!(['"]\s?))\?/gi, function () {
    const meta = params[index];
    let value;
    if (isNum(meta)) {
      value = meta;
    } else if (isString(meta)) {
      value = `"${meta}"`;
    } else {
      value = meta;
    }
    index++;
    return value;
  });
}

export function createDBSql(dbname: string): string {
  if (!dbname) return '';
  return jointSql(CREATE_DATABASE, `\`${dbname}\``).replace(/['"]/g, '');
}
