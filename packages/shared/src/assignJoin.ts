import { getKeys, hasOwn, isArray, isBaseType } from './utils';
import { setFieldAs } from './setFieldAs';

/**
 * 合并对象(有相同key,自动递增field(++n)) 类似object.assign
 *
 * eg: assignJoin({a:1},{b:2}) {a:1,b:2}
 *     assignJoin({a:1},{a:2}) {a:1,a(1):2}
 *     assignJoin({a:1},{a:2},{a:3}) {a:1,a(1):2,a(3):3}
 * @param target 源对象
 * @param source 目标对象
 * @returns object
 */

export function assignJoin(
  target: any,
  source: Array<any> | object,
  diffCB?: Function
) {
  let res = target;
  if (target === null || isBaseType(target)) {
    res = {};
  }
  if (!isArray(source)) source = [source];

  for (let index = 0; index < (source as Array<any>).length; index++) {
    // @ts-ignore
    const item = source[index];
    if (item === null || isBaseType(item)) continue;
    for (const key in item) {
      if (isArray(res) && isArray(item)) {
        res.push(item[key]);
      } else if (hasOwn(res, key)) {
        const fieldName = setFieldAs(getKeys(res).join(','), key);
        if (!fieldName) continue;

        diffCB && diffCB(true, key, item[key], fieldName);
        res[fieldName] = item[key];
      } else {
        res[key] = item[key];
        diffCB && diffCB(false, key, item[key], key);
      }
    }
  }
  return res;
}

export const assign = Object.assign;
