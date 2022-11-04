import { getKeys, hasOwn, isObject, setFieldAs } from '.';

/**
 * 合并对象(有相同key,自动变成field(++n)) 类似object.assign
 *
 * eg: assignJoin({a:1},{b:2}) {a:1,b:2}
 *     assignJoin({a:1},{a:2}) {a:1,a(1):2}
 *     assignJoin({a:1},{a:2},{a:3}) {a:1,a(1):2,a(3):3}
 * sss
 * @param target 源对象
 * @param source 目标对象
 * @returns object
 */
export function assignJoin(target: object, ...source: Array<object>) {
  // debugger;
  let res = target;
  if (target === null || !isObject(target)) {
    res = {};
  }
  for (let index = 0; index < source.length; index++) {
    const item = source[index];
    if (item === null || !isObject(item)) continue;
    for (const key in item) {
      if (hasOwn(res, key)) {
        const fieldName = setFieldAs(getKeys(res).join(','));
        fieldName && (res[fieldName] = item[key]);
      } else {
        res[key] = item[key];
      }
    }
  }
  return res;
}
