import { isArray, isBaseType } from './utils';

type CloneRecord = Record<string, unknown>;

export function clone<T>(value: T): T {
  if (isBaseType(value) || value === null) return value;
  const obj: Array<unknown> | CloneRecord = isArray(value) ? [] : {};
  const source = value as Array<unknown> | CloneRecord;
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      const element = source[key];
      obj[key] = clone(element);
    }
  }
  return obj as T;
}
