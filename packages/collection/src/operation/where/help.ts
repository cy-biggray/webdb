import { isObject, isString } from '@webdb/shared';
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
  const value: { k: unknown; v: any; kStore?: string; vStore?: string } = {
    k: undefined,
    v: undefined,
    kStore: undefined,
    vStore: undefined
  };
  if (!isObject(obj)) return value;
  for (const key in obj) {
    if (key) {
      value.k = key.split('.').pop();
      value.kStore = key.split('.').shift();
      value.v = {
        ...obj[key],
        value: isString(obj[key].value)
          ? obj[key].value.split('.').pop()
          : obj[key].value
      };
      value.vStore = isString(obj[key].value)
        ? obj[key].value.split('.').shift()
        : '';
      del && delete obj[key];
      return value;
    }
  }
  return value;
};
