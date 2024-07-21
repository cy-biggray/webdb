import { getLength, isArray, isDOMStringList, isObject } from '.';

export function isEmpty(value: any) {
  if (value instanceof Boolean) return !value;
  if (isObject(value) || isArray(value)) return !getLength(value);
  return !value;
}

export function domStringListToArray(domList: DOMStringList): Array<string> {
  if (!isDOMStringList(domList)) return [];
  const fields: Array<string> = [];
  for (const dom of Array.from(domList)) {
    fields.push(dom);
  }
  return fields;
}
