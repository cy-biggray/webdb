export * from './err';
export * from './typeFlag';
export * from './globalthis';
export * from './global';
export * from './promise';
export * from './compose';
export * from './noop';
export * from './extend';
export * from './lru';
export * from './workpool';
export * from './setFieldAs';
export * from './assignJoin';
// export * from './utils';

export const isObject = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Object]';

export const isString = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object String]';

export const isBaseType = <T>(value: T): boolean => typeof value !== 'object';

export const isNum = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Number]';

export const isArray = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Array]';

export const isFunction = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Function]';
export const isEmptyObj = <T>(value: T): boolean => !Object.keys(value!).length;

export const isEmptyArr = <T extends Array<any>>(value: T): boolean =>
  !(value as Array<any>).length;

export const isBoole = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Boolean]';

export const isPromise = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Promise]';

export const isNull = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Null]';

export const isUnf = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Undefined]';

export const hasOwn = (obj: object, key: PropertyKey) => {
  return Object.prototype.hasOwnProperty.call(obj, key);
};
export const getKeys = <T extends { toString: () => string }>(value: T) => {
  return Object.keys(value!);
};
export const arrayIsExistItem = (array: Array<any>, item: any) => {
  const index = array.indexOf(item);
  return index > -1;
};
export const getLength = <T extends { toString: () => string }>(
  value: T
): number => getKeys(value).length;

export const toArray = <T>(agm: any): Array<T> =>
  Array.prototype.slice.call(agm);

export const def = (obj: object, key: string | symbol, value: any) => {
  Object.defineProperty(obj, key, {
    configurable: false,
    enumerable: false,
    writable: false,
    value
  });
  return obj;
};

export const sortBy = (
  array: Array<any>,
  key: string,
  order = 'asc'
): Array<any> => {
  return array.sort(function (a, b) {
    if (order === 'asc') {
      return a[key] - b[key];
    } else {
      return b[key] - a[key];
    }
  });
};

export const proto = (obj: object) => {
  return Object.getPrototypeOf(obj);
};
