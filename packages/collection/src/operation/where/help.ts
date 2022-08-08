import { isObject } from '@webdb/shared';
/**
 * 获取对象的第一个值
 * @param obj
 * @param del 是否删除第一个值
 * @returns
 */
export const getObjectFirst = (
  obj: object,
  del = false
): { k: unknown; v: unknown } => {
  const value: { k: unknown; v: any } = { k: undefined, v: undefined };
  if (!isObject(obj)) return value;
  for (const key in obj) {
    if (key) {
      value.k = key;
      value.v = obj[key];
      del && delete obj[key];
      return value;
    }
  }
  return value;
};
