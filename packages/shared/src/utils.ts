import { ExtractNormalKey } from '@dswda/types';
export const isObject = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Object]';

export const isDOMStringList = <T>(value: T): boolean => {
  if (!value) return false;
  return Object.prototype.toString.call(value) === '[object DOMStringList]';
};

export const isString = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object String]';

export const isBaseType = <T>(value: T): boolean => typeof value !== 'object';

export const isNum = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Number]';

export const isArray = <T>(value: T): boolean => Array.isArray(value);

export const isFunction = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Function]' ||
  Object.prototype.toString.call(value) === '[object AsyncFunction]';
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

/**
 * 检查值是否为 NaN
 */
export const isNaNValue = <T>(value: T): boolean =>
  typeof value === 'number' && Number.isNaN(value);

export const isSimpleType = <T>(value: T): boolean => {
  // 排除 undefined 和 NaN
  if (isUnf(value) || isNaNValue(value)) return false;
  return isBaseType(value);
};

export const isEqual = (obj1: any, obj2: any) => {
  if (obj1 === obj2) {
    return true;
  }
  if (isBaseType(obj1) || isBaseType(obj2)) {
    return obj1 === obj2;
  }
  const obj1Keys = Object.keys(obj1);
  const obj2Keys = Object.keys(obj2);
  if (obj1Keys.length !== obj2Keys.length) {
    return false;
  }
  for (const key in obj1) {
    if (!isEqual(obj1[key], obj2[key])) {
      return false;
    }
  }
  return true;
};

export function get(obj: object, prop = '', defaultValue: any = undefined) {
  if (!isObject(obj)) return defaultValue;
  if (!prop) return obj;
  const props = prop.split('.');
  for (let index = 0; index < props.length; index++) {
    const meta = props[index];
    if (!hasOwn(obj, meta)) return defaultValue;
    const tmpValue = obj[meta as keyof typeof obj];
    obj = tmpValue;
  }
  return obj;
}

export function objectClean(obj: Record<string, any>, clearOneSelf: boolean) {
  if (!isObject(obj)) return {};
  const result = clearOneSelf ? obj : clone(obj);
  for (const key in result) {
    result[key] = undefined;
  }
  return result;
}

export const hasOwn = (obj: object, key: PropertyKey) => {
  if (!obj || !isObject(obj)) return false;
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
): number => {
  if (!value) return 0;
  return getKeys(value).length;
};

export const toArray = <T>(agm: any): Array<T> =>
  Array.prototype.slice.call(agm);

export function objToArray(obj: Record<string, any>) {
  try {
    return getKeys(obj).map(key => obj[key]);
  } catch (error) {
    return [];
  }
}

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

export const mergeObject = (...args: Record<string, any>[]) => {
  let obj = {};
  for (let index = 0; index < Array.from(args).length; index++) {
    const item = Array.from(args)[index];
    if (!isObject(item)) continue;
    obj = { ...obj, ...item };
  }
  return obj;
};

export function customObject(
  obj: Record<string, any>,
  modifyField: Function = (field: string) => field
) {
  if (!isObject(obj)) return {};
  const returnObject: Record<string, any> = {};
  for (const key in obj) {
    returnObject[modifyField(key)] = obj[key];
  }
  return returnObject;
}

/**
 * 检查是否支持 Web Workers
 */
export function supportWorkers(): boolean {
  return typeof Worker !== 'undefined';
}

/**
 * 去掉name记录重复的后缀
 * @param name tb1(1)
 * @returns tb1
 */
export const minusRepeatSuffix = (name: string) =>
  name.replace(/([\w\W]+?)(\(\d+\))?$/, '$1');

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

export function clone(value: any) {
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
}

export function createObjectSymbol<M extends object>(
  returnTypeFn?: (key: ExtractNormalKey<M>, value: any) => any
) {
  return function apiSymbolHandler(this: M) {
    const entries: Array<ExtractNormalKey<M>> = Object.keys(this) as Array<
      ExtractNormalKey<M>
    >;
    let index = 0;
    const getValue = (index: number) => {
      const key = entries[index];
      const value = this[key];
      return isFunction(returnTypeFn) ? returnTypeFn!(key, value) : key;
    };
    return {
      next() {
        if (index < entries.length) {
          return {
            value: getValue(index++),
            done: false
          };
        } else {
          return {
            value: undefined,
            done: true
          };
        }
      }
    };
  };
}

export function objectIterator<M extends object>(
  obj: M,
  returnTypeFn?: (key: ExtractNormalKey<M>, value: any) => any
) {
  if (!isObject(obj)) return false;
  if (typeof (obj as any)[Symbol.iterator] === 'function') {
    return false;
  }
  def(obj, Symbol.iterator, createObjectSymbol<M>(returnTypeFn));
  return obj;
}

export async function wait(timer = 1000) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(timer);
    }, timer);
  });
}

export function formatUnits(kb: number) {
  const units = ['KB', 'MB', 'GB', 'TB', 'PB'];
  let unitIndex = 0;
  if (kb <= 0 || !kb) {
    return {
      unit: 'KB',
      value: 0
    };
  }
  while (kb >= 1024 && unitIndex < units.length - 1) {
    kb /= 1024;
    unitIndex++;
  }
  return {
    unit: units[unitIndex],
    value: Number(kb.toFixed(2))
  };
}

export function error(msg: any) {
  throw new Error(msg);
}

export function arrayToMap(array: Array<any>, fn = (data: any) => data) {
  if (!array.length) {
    return array;
  }
  const map = {};

  for (let index = 0; index < array.length; index++) {
    const meta = array[index];
    const value = fn(meta);
    if (isObject(value)) {
      Object.assign(map, value);
    }
  }
  return map;
}
