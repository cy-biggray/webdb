import { isArray, isBaseType } from '.';

export const clone = (value: any) => {
  if (isBaseType(value) || value === null) return value;
  const obj = isArray(value) ? [] : {};
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      const element = value[key];
      // @ts-ignore
      obj[key] = clone(element);
    }
  }
  return obj;
};
