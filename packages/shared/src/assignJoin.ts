import { getKeys, hasOwn, isArray, isBaseType } from './utils';
import { setFieldAs } from './setFieldAs';

type AssignJoinRecord = Record<string, unknown>;
type AssignJoinValue = AssignJoinRecord | Array<unknown>;
type AssignDiffCallback = (
  duplicated: boolean,
  key: string,
  value: unknown,
  fieldName: string
) => void;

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
  target: unknown,
  source: Array<unknown> | object,
  diffCB?: AssignDiffCallback
): AssignJoinValue {
  let res: AssignJoinValue =
    target === null || isBaseType(target) || !target
      ? {}
      : (target as AssignJoinValue);
  if (target === null || isBaseType(target)) {
    res = {};
  }
  const sourceList = isArray(source) ? source : [source];

  for (let index = 0; index < sourceList.length; index++) {
    const item = sourceList[index];
    if (item === null || isBaseType(item)) continue;
    const sourceItem = item as AssignJoinValue;
    for (const key in sourceItem) {
      if (isArray(res) && isArray(sourceItem)) {
        res.push(sourceItem[key]);
      } else if (hasOwn(res, key)) {
        const fieldName = setFieldAs(getKeys(res).join(','), key);
        if (!fieldName) continue;

        diffCB && diffCB(true, key, sourceItem[key], fieldName);
        (res as AssignJoinRecord)[fieldName] = sourceItem[key];
      } else {
        (res as AssignJoinRecord)[key] = sourceItem[key];
        diffCB && diffCB(false, key, sourceItem[key], key);
      }
    }
  }
  return res;
}

export const assign = Object.assign;
