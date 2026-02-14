import { collectionMethod } from '@dswda/types';
import { get, hasOwn, isArray, isFunction, isObject } from './utils';
import { warnHandle } from './log';

export const warn = console.warn;
export enum MiddleContextType {
  REQUEST = 'request',
  RESPONSE = 'response'
}

export type MiddleContextResult<TData = unknown> = {
  type: collectionMethod;
  data: TData;
};
export type MiddleContext<TData = unknown> = {
  type: MiddleContextType;
  result: MiddleContextResult<TData>;
};

export type Context = {
  request: MiddleContext<unknown[]> | undefined;
  response: MiddleContext | undefined;
};

export type Next = () => Promise<Context>;

export type Middle = (context: Context, next: Next) => MiddleContext | void;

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
export function isRequestMiddle(middleType: string | undefined) {
  if (!middleType) return false;
  return middleType === MiddleContextType.REQUEST;
}
export function isResponseMiddle(middleType: string | undefined) {
  if (!middleType) return false;
  return middleType === MiddleContextType.RESPONSE;
}

// 获取枚举所有值
export function getEnumValues<T>(enumObj: {
  [key in keyof T]: T[key];
}): T[keyof T][] {
  return Object.keys(enumObj).map(key => enumObj[key as keyof T]);
}
export function getEnumKeys<T>(enumObj: T) {
  return Object.keys(enumObj as unknown as object).map(key => key);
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
  const requestPreMiddle: Array<MiddleConfig> = [];
  const responsePreMiddle: Array<MiddleConfig> = [];
  const requestNormalMiddle: Array<MiddleConfig> = [];
  const responseNormalMiddle: Array<MiddleConfig> = [];
  const requestLastMiddle: Array<MiddleConfig> = [];
  const responseLastMiddle: Array<MiddleConfig> = [];
  let requestMiddle: Array<MiddleConfig> = [];
  let responseMiddle: Array<MiddleConfig> = [];
  function setRequestMiddle(middle: MiddleConfig) {
    const model = middle.model!;
    if (isPreMiddleModel(model)) {
      requestPreMiddle.unshift(middle);
    }
    if (isNormalMiddleModel(model)) {
      requestNormalMiddle.unshift(middle);
    }
    if (isLastMiddleModel(model)) {
      requestLastMiddle.unshift(middle);
    }

    requestMiddle = requestPreMiddle.concat(
      requestNormalMiddle,
      requestLastMiddle
    );
  }
  function setResponseMiddle(middle: MiddleConfig) {
    const model = middle.model!;
    if (isPreMiddleModel(model)) {
      responsePreMiddle.unshift(middle);
    }
    if (isNormalMiddleModel(model)) {
      responseNormalMiddle.unshift(middle);
    }
    if (isLastMiddleModel(model)) {
      responseLastMiddle.unshift(middle);
    }

    responseMiddle = responsePreMiddle.concat(
      responseNormalMiddle,
      responseLastMiddle
    );
  }
  function categoryMiddle(middle: MiddleConfig, type: MiddleContextType) {
    switch (type) {
      case MiddleContextType.REQUEST:
        setRequestMiddle(middle);
        break;
      case MiddleContextType.RESPONSE:
        setResponseMiddle(middle);
        break;
    }
  }

  for (let index = 0; index < middles.length; index++) {
    const middle = middles[index];
    categoryMiddle(middle, middle.type!);
  }

  return requestMiddle.concat(responseMiddle);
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
    warnHandle('middle:invalid param!');
    return false;
  }
  if (!isFunction((middle as MiddleConfig).setup)) {
    warnHandle('Middle setup does not exist or is not a function!');
    return false;
  }
  const middleModel = (middle as MiddleConfig).model;
  if (!middleModel || !isMiddleModel(middleModel)) {
    warnHandle(
      `The middle model does not exist or has been set to the to the default 'pre'`
    );
    (middle as MiddleConfig).model = 'pre';
  }

  const middleType = (middle as MiddleConfig).type;
  if (!middleType || !isMiddleType(middleType)) {
    warnHandle(
      `The middle model does not exist or has been set to the to the default 'MiddleContextType.REQUEST'`
    );
    (middle as MiddleConfig).type = MiddleContextType.REQUEST;
  }
  return middle as MiddleConfig;
}
