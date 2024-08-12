import { collectionMethodNames, warn } from '@webdb/core';
import { get, hasOwn, isArray, isFunction, isObject } from '.';

export enum MiddleContextType {
  REQUEST = 'request',
  RESPONSE = 'response'
}
export type MiddleContext = {
  type: MiddleContextType;
  result: {
    type: collectionMethodNames;
    data: any;
  };
};

export type Middle = (context: MiddleContext, next: Function) => MiddleContext;

export type MiddleModel = 'pre' | 'normal' | 'last';

export type MiddleConfig = {
  name: string;
  model?: MiddleModel;
  type?: MiddleContextType;
  setup: Middle;
};
export function isMiddleModel(model: string) {
  const mMap = { pre: 'pre', normal: 'normal', last: 'last' };
  return hasOwn(mMap, model);
}

export function isPreMiddleModel(model: string) {
  return model === 'pre';
}
export function isNormalMiddleModel(model: string) {
  return model === 'normal';
}
export function isLastMiddleModel(model: string) {
  return model === 'last';
}

// 获取枚举所有值
export function getEnumValues<T>(enumObj: {
  [key in keyof T]: T[key];
}): T[keyof T][] {
  return Object.keys(enumObj).map(key => enumObj[key as keyof T]);
}
export function getEnumKeys<T>(enumObj: T) {
  return Object.keys(enumObj as object).map(key => key);
}

export function isMiddleType(type: string): Boolean {
  return (getEnumValues(MiddleContextType) as string[]).includes(type);
}

export function pickMiddle(middles: Array<MiddleConfig>): Array<Middle> {
  if (!isArray(middles) || !middles.length) return [];
  return middles.map(middle => middle.setup);
}

export function sortMiddle(middles: Array<MiddleConfig> = []) {
  if (!isArray(middles) || !middles.length) return [];
}

export function parseRequestMiddle(context: MiddleContext, prop = '') {
  if (!isRequestContext(context)) return undefined;
  return get(context, prop ? 'result.' + prop : 'result');
}

export function isRequestContext(context: MiddleContext) {
  const type = context.type;
  return type === MiddleContextType.REQUEST;
}

export function isResponseContext(context: MiddleContext) {
  const type = context.type;
  return type === MiddleContextType.RESPONSE;
}

export function checkMiddle(
  middle: MiddleConfig | Middle
): boolean | MiddleConfig {
  if (isFunction(middle)) {
    return {
      name: middle.name,
      model: 'pre',
      type: MiddleContextType.REQUEST,
      setup: middle as Middle
    };
  }

  if (!isObject(middle)) {
    __DEV__ && warn('invalid param!');
    return false;
  }
  if (!isFunction((middle as MiddleConfig).setup)) {
    __DEV__ && warn('Middle setup does not exist or is not a function!');
    return false;
  }
  const middleModel = (middle as MiddleConfig).model;
  if (!middleModel || !isMiddleModel(middleModel)) {
    __DEV__ &&
      warn(
        `The middle model does not exist or has been set to the to the default 'pre'`
      );
    (middle as MiddleConfig).model = 'pre';
  }

  const middleType = (middle as MiddleConfig).type;
  if (!middleType || !isMiddleType(middleType)) {
    __DEV__ &&
      warn(
        `The middle model does not exist or has been set to the to the default 'MiddleContextType.REQUEST'`
      );
    (middle as MiddleConfig).type = MiddleContextType.REQUEST;
  }
  return middle as MiddleConfig;
}
