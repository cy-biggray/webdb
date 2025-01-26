import { isFunction, isObject, warnHandle } from '@dswda/shared';

export interface extraReturn {
  has(method: string): boolean;
  [key: string]: any;
}

export function initProxy<T extends Record<string, any>>(
  manager: T,
  extra: extraReturn | undefined
) {
  if (!isObject(manager)) return false;
  for (const key in manager) {
    if (!Object.prototype.hasOwnProperty.call(manager, key)) continue;
    observe(manager, key, isFunction(manager[key]), extra);
  }
}

function proxyExtra(
  extra: extraReturn,
  key: string,
  isFn: boolean,
  initialValue: any
) {
  if (!extra.has(key)) return false;
  if (!isFn) return false;
  extra.setInitialValue(initialValue);
  return extra[key];
}

function observe<T extends Record<string, any>>(
  manager: T,
  key: string,
  isFn: boolean,
  extra: extraReturn | undefined
) {
  const initialValue = manager[key];
  if (!isObject(manager)) return false;
  function definitionGetter() {
    if (!extra) {
      return initialValue;
    }
    const proxy = proxyExtra(extra, key, isFn, initialValue);
    if (!proxy) return initialValue;
    return proxy;
  }
  function definitionSetter(value: any) {
    __DEV__ && manager[key]
      ? warnHandle(`${key} Cannot be modfiend to ${value}`)
      : warnHandle(`cannot customize methods`);
    return false;
  }
  Object.defineProperty(manager, key, {
    enumerable: true,
    configurable: false,
    get: definitionGetter,
    set: definitionSetter
  });
}
