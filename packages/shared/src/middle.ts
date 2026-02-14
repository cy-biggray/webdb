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

export type RequestMiddleData = Array<unknown>;

export type Context = {
  request: MiddleContext<RequestMiddleData> | undefined;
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
const middleModels = {
  pre: 'pre',
  normal: 'normal',
  last: 'last'
} as const;

export function isMiddleModel(model: string): model is MiddleModel {
  return hasOwn(middleModels, model);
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
export function isRequestMiddle(
  middleType: string | undefined
): middleType is MiddleContextType.REQUEST {
  if (!middleType) return false;
  return middleType === MiddleContextType.REQUEST;
}
export function isResponseMiddle(
  middleType: string | undefined
): middleType is MiddleContextType.RESPONSE {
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

export function isMiddleType(type: string): type is MiddleContextType {
  return isRequestMiddle(type) || isResponseMiddle(type);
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

export function parseRequestMiddle<TData = RequestMiddleData>(
  context: MiddleContext<TData> | undefined,
  prop = ''
) {
  if (!isRequestContext(context)) return undefined;
  return get(context, prop ? 'result.' + prop : 'result');
}

export function isRequestContext<TData = RequestMiddleData>(
  context: MiddleContext<TData> | undefined
): context is MiddleContext<TData> {
  if (!context) return false;
  const type = context.type;
  return type === MiddleContextType.REQUEST;
}

export function isResponseContext<TData = unknown>(
  context: MiddleContext<TData> | undefined
): context is MiddleContext<TData> {
  if (!context) return false;
  const type = context.type;
  return type === MiddleContextType.RESPONSE;
}

export function checkMiddle(
  middle: MiddleConfig | Middle
): MiddleConfig | false {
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
  const normalizedMiddle: MiddleConfig = { ...middle };
  const middleModel = normalizedMiddle.model;
  if (!middleModel || !isMiddleModel(middleModel)) {
    warnHandle(
      `The middle model does not exist or has been set to the to the default 'pre'`
    );
    normalizedMiddle.model = 'pre';
  }

  const middleType = normalizedMiddle.type;
  if (!middleType || !isMiddleType(middleType)) {
    warnHandle(
      `The middle model does not exist or has been set to the to the default 'MiddleContextType.REQUEST'`
    );
    normalizedMiddle.type = MiddleContextType.REQUEST;
  }
  return normalizedMiddle;
}
