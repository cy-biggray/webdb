import { ExtractNormalKey, StorageSize } from '@dswda/types';
type StringObjectRecord = Record<string, unknown>;

export const isObject = (value: unknown): value is StringObjectRecord =>
  Object.prototype.toString.call(value) === '[object Object]';

type ObjectFields<T extends object> = Extract<keyof T, string>;
type ObjectValue<T extends object> = T[ObjectFields<T>];
type CleanedObject<T extends object> = Record<ObjectFields<T>, undefined>;
type KeyReadableObject = StringObjectRecord | Array<unknown>;
type UnionToIntersection<T> = (
  T extends unknown ? (value: T) => void : never
) extends (value: infer R) => void
  ? R
  : never;
type AnyFunction = (...args: Array<unknown>) => unknown;
type MergeObjectArgs = Array<object | null | undefined>;
type MergedObject<TArgs extends MergeObjectArgs> = StringObjectRecord &
  UnionToIntersection<NonNullable<TArgs[number]>>;
type BaseTypeValue =
  | string
  | number
  | boolean
  | symbol
  | bigint
  | undefined
  | AnyFunction;
type DOMStringListLike = {
  readonly length: number;
  item(index: number): string | null;
  contains?(str: string): boolean;
  [index: number]: string;
};
type ObjectIteration<T> = {
  next(): {
    value: T | undefined;
    done: boolean;
  };
};
type ObjectIterable<T> = {
  [Symbol.iterator](): ObjectIteration<T>;
};
type ObjectIteratorMapper<M extends object, TResult> = (
  key: ExtractNormalKey<M>,
  value: M[ExtractNormalKey<M>]
) => TResult;

export const isDOMStringList = (value: unknown): value is DOMStringListLike => {
  if (!value) return false;
  return Object.prototype.toString.call(value) === '[object DOMStringList]';
};

export const isString = (value: unknown): value is string =>
  Object.prototype.toString.call(value) === '[object String]';

export const isBaseType = (value: unknown): value is BaseTypeValue =>
  typeof value !== 'object';

export const isNum = (value: unknown): value is number =>
  Object.prototype.toString.call(value) === '[object Number]';

export const isArray = (value: unknown): value is Array<unknown> =>
  Array.isArray(value);

export const isFunction = (value: unknown): value is AnyFunction =>
  Object.prototype.toString.call(value) === '[object Function]' ||
  Object.prototype.toString.call(value) === '[object AsyncFunction]';
export const isEmptyObj = (value: unknown): boolean => getLength(value) === 0;

export const isEmptyArr = <T>(value: ArrayLike<T>): boolean => !value.length;

export const isBoole = (value: unknown): value is boolean =>
  Object.prototype.toString.call(value) === '[object Boolean]';

export const isPromise = (value: unknown): value is Promise<unknown> =>
  Object.prototype.toString.call(value) === '[object Promise]';

export const isNull = (value: unknown): value is null => value === null;

export const isUnf = (value: unknown): value is undefined =>
  value === undefined;

/**
 * 检查值是否为 NaN
 */
export const isNaNValue = (value: unknown): value is number =>
  typeof value === 'number' && Number.isNaN(value);

export const isSimpleType = (
  value: unknown
): value is Exclude<BaseTypeValue, undefined> => {
  // 排除 undefined 和 NaN
  if (isUnf(value) || isNaNValue(value)) return false;
  return isBaseType(value);
};

function isKeyReadableObject(value: unknown): value is KeyReadableObject {
  return isArray(value) || isObject(value);
}

function readObjectValue(value: KeyReadableObject, key: string): unknown {
  return value[key];
}

export const isEqual = (obj1: unknown, obj2: unknown): boolean => {
  if (obj1 === obj2) {
    return true;
  }
  if (
    isBaseType(obj1) ||
    isBaseType(obj2) ||
    typeof obj1 !== 'object' ||
    typeof obj2 !== 'object'
  ) {
    return obj1 === obj2;
  }
  if (!obj1 || !obj2) {
    return obj1 === obj2;
  }
  if (!isKeyReadableObject(obj1) || !isKeyReadableObject(obj2)) {
    return false;
  }
  const obj1Keys = getKeys(obj1);
  const obj2Keys = getKeys(obj2);
  if (obj1Keys.length !== obj2Keys.length) {
    return false;
  }
  for (const key of obj1Keys) {
    if (!hasOwn(obj2, key)) {
      return false;
    }
    if (!isEqual(readObjectValue(obj1, key), readObjectValue(obj2, key))) {
      return false;
    }
  }
  return true;
};

export function get<TResult>(obj: TResult): TResult;
export function get<TResult = unknown>(
  obj: unknown,
  prop: string
): TResult | undefined;
export function get<TResult, TDefault = undefined>(
  obj: unknown,
  prop: string,
  defaultValue: TDefault
): TResult | TDefault;
export function get<TResult, TDefault>(
  obj: unknown,
  prop = '',
  defaultValue?: TDefault
): TResult | TDefault | undefined {
  if (!isObject(obj)) return defaultValue;
  if (!prop) return obj as TResult;
  const props = prop.split('.');
  let result: unknown = obj;
  for (let index = 0; index < props.length; index++) {
    const meta = props[index];
    if (!isObject(result) || !hasOwn(result, meta)) return defaultValue;
    result = (result as StringObjectRecord)[meta];
  }
  return result as TResult;
}

export function objectClean<T extends object>(
  obj: T,
  clearOneSelf: boolean
): CleanedObject<T> {
  if (!isObject(obj)) return {} as CleanedObject<T>;
  const result = clearOneSelf ? obj : clone(obj);
  if (!isObject(result)) return {} as CleanedObject<T>;
  const source = result as StringObjectRecord;
  for (const key in source) {
    source[key] = undefined;
  }
  return source as CleanedObject<T>;
}

export const hasOwn = <T extends object, K extends PropertyKey>(
  obj: T,
  key: K
): key is Extract<K, keyof T> => {
  return Object.prototype.hasOwnProperty.call(obj, key);
};
export function getKeys<T extends object>(value: T): Array<ObjectFields<T>>;
export function getKeys<T>(value: ArrayLike<T>): Array<string>;
export function getKeys(value: object | ArrayLike<unknown>): Array<string> {
  return Object.keys(value);
}
export const arrayIsExistItem = <T>(array: Array<T>, item: T): boolean => {
  const index = array.indexOf(item);
  return index > -1;
};
export const getLength = (value: unknown): number => {
  if (!value || (!isObject(value) && !isArray(value))) return 0;
  return getKeys(value).length;
};

export const toArray = <T>(value: ArrayLike<T> | null | undefined): Array<T> =>
  value ? Array.prototype.slice.call(value) : [];

export function objToArray<T>(
  obj: Record<string, T> | null | undefined
): Array<T> {
  if (!obj || !isObject(obj)) {
    return [];
  }
  return getKeys(obj).map(key => obj[key]);
}

export const def = <T extends object, V>(
  obj: T,
  key: string | symbol,
  value: V
) => {
  Object.defineProperty(obj, key, {
    configurable: false,
    enumerable: false,
    writable: false,
    value
  });
  return obj;
};

export const proto = <T extends object>(obj: T): object | null =>
  Object.getPrototypeOf(obj);

export const mergeObject = <TArgs extends MergeObjectArgs>(
  ...args: TArgs
): MergedObject<TArgs> => {
  let obj: StringObjectRecord = {};
  for (let index = 0; index < args.length; index++) {
    const item = args[index];
    if (!isObject(item)) continue;
    obj = { ...obj, ...item };
  }
  return obj as MergedObject<TArgs>;
};

export function customObject<T extends object>(
  obj: T,
  modifyField: (field: string) => string = field => field
): Record<string, ObjectValue<T>> {
  if (!isObject(obj)) return {} as Record<string, ObjectValue<T>>;
  const source = obj as StringObjectRecord;
  const returnObject: Record<string, ObjectValue<T>> = {};
  for (const key in source) {
    returnObject[modifyField(key)] = source[key] as ObjectValue<T>;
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

export function isEmpty(value: unknown): boolean {
  if (value instanceof Boolean) return !value.valueOf();
  if (isObject(value) || isArray(value)) {
    return !getLength(value);
  }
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

export function clone<T>(value: T): T {
  if (isBaseType(value) || value === null) return value;
  if (Array.isArray(value)) {
    return value.map(item => clone(item)) as unknown as T;
  }
  if (!isObject(value)) return value;
  const obj: StringObjectRecord = {};
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      const element = value[key];
      obj[key] = clone(element);
    }
  }
  return obj as T;
}

export function createObjectSymbol<M extends object>(): (
  this: M
) => ObjectIteration<ExtractNormalKey<M>>;
export function createObjectSymbol<M extends object, TResult>(
  returnTypeFn: ObjectIteratorMapper<M, TResult>
): (this: M) => ObjectIteration<TResult>;
export function createObjectSymbol<
  M extends object,
  TResult = ExtractNormalKey<M>
>(
  returnTypeFn?: ObjectIteratorMapper<M, TResult>
): (this: M) => ObjectIteration<TResult | ExtractNormalKey<M>> {
  return function apiSymbolHandler(this: M) {
    const entries: Array<ExtractNormalKey<M>> = Object.keys(this) as Array<
      ExtractNormalKey<M>
    >;
    let index = 0;
    const getValue = (index: number) => {
      const key = entries[index];
      const value = this[key];
      return returnTypeFn ? returnTypeFn(key, value) : key;
    };
    return {
      next() {
        if (index < entries.length) {
          return {
            value: getValue(index++),
            done: false
          };
        } else {
          return { value: undefined, done: true };
        }
      }
    };
  };
}

export function objectIterator<M extends object>(
  obj: M
): (M & ObjectIterable<ExtractNormalKey<M>>) | false;
export function objectIterator<M extends object, TResult>(
  obj: M,
  returnTypeFn: ObjectIteratorMapper<M, TResult>
): (M & ObjectIterable<TResult>) | false;
export function objectIterator<M extends object, TResult>(
  obj: M,
  returnTypeFn?: ObjectIteratorMapper<M, TResult>
) {
  if (!isObject(obj)) return false;
  const iterable = obj as M & Partial<ObjectIterable<unknown>>;
  if (typeof iterable[Symbol.iterator] === 'function') {
    return false;
  }
  def(
    obj,
    Symbol.iterator,
    returnTypeFn
      ? createObjectSymbol<M, TResult>(returnTypeFn)
      : createObjectSymbol<M>()
  );
  return obj as M & ObjectIterable<TResult | ExtractNormalKey<M>>;
}

export async function wait(timer = 1000): Promise<number> {
  return new Promise<number>(resolve => {
    setTimeout(() => {
      resolve(timer);
    }, timer);
  });
}

export function formatUnits(kb: number): StorageSize {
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

export function error(msg: unknown): never {
  throw new Error(String(msg));
}

export function arrayToMap<
  TItem,
  TMap extends Record<string, unknown> = Record<string, unknown>
>(
  array: Array<TItem>,
  fn: (data: TItem) => TMap | undefined = data => data as unknown as TMap
): TMap {
  const map = {} as TMap;
  if (!array.length) {
    return map;
  }

  for (let index = 0; index < array.length; index++) {
    const meta = array[index];
    const value = fn(meta);
    if (isObject(value)) {
      Object.assign(map, value);
    }
  }
  return map;
}
