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
// export * from './utils';

export type UN_EMPTY =
  | string
  | number
  | Array<any>
  | object
  | boolean
  | undefined
  | (() => any);
export const isObject = (value: UN_EMPTY | unknown): boolean =>
  Object.prototype.toString.call(value) === '[object Object]';

export const isString = (value: UN_EMPTY): boolean =>
  Object.prototype.toString.call(value) === '[object String]';

export const isBaseType = (value: UN_EMPTY): boolean =>
  typeof value !== 'object';

export const isNum = (value: UN_EMPTY): boolean =>
  Object.prototype.toString.call(value) === '[object Number]';

export const isArray = (value: UN_EMPTY): boolean =>
  Object.prototype.toString.call(value) === '[object Array]';

export const isFunction = (value: UN_EMPTY): boolean =>
  Object.prototype.toString.call(value) === '[object Function]';
export const isEmptyObj = (value: UN_EMPTY): boolean =>
  !Object.keys(value!).length;

export const isEmptyArr = (value: UN_EMPTY): boolean =>
  !(value as Array<any>).length;

export const isBoole = (value: UN_EMPTY): boolean =>
  Object.prototype.toString.call(value) === '[object Boolean]';

export const isNull = (value: UN_EMPTY): boolean =>
  Object.prototype.toString.call(value) === '[object Null]';

export const isUnf = (value: UN_EMPTY | undefined): boolean =>
  Object.prototype.toString.call(value) === '[object Undefined]';

export const hasOwn = (obj: object, key: PropertyKey) => {
  return Object.prototype.hasOwnProperty.call(obj, key);
};
export const getKeys = (value: UN_EMPTY) => {
  return Object.keys(value!);
};
export const arrayIsExistItem = (array: Array<any>, item: any) => {
  const index = array.indexOf(item);
  return index > -1;
};
export const getLength = (value: UN_EMPTY): number => getKeys(value).length;

export const def = (obj: object, key: string | symbol, value: any) => {
  Object.defineProperty(obj, key, {
    configurable: false,
    enumerable: false,
    writable: false,
    value
  });
  return obj;
};

export const proto = (obj: object) => {
  return Object.getPrototypeOf(obj);
};
