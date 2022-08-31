// todo... test fn
export const sqltestfn = () => {
  return true;
};

/**
 * 动态拼接sql
 * eg: joinsql('select * from rb1 where a=? and b=?',1,'2')
 * return 'selet * from tb1 where a=1 and b="2"'
 * @returns  sql str
 */
export function jointSql() {
  // eslint-disable-next-line prefer-rest-params
  const params = [...arguments];
  if (!params.length) return '';
  if (params.length === 1) return params[0];
  const str = params.shift();
  if (!str.trim()) return '';
  let index = 0;
  return str.replace(/(?<!(['"]\s?))\?/gi, function () {
    const meta = params[index];
    let value;
    if (Object.prototype.toString.call(meta) === '[object Number]') {
      value = meta;
    } else {
      value = JSON.stringify(meta);
    }
    index++;
    return value;
  });
}
