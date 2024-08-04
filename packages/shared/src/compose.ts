import { Middle } from '@webdb/core/src/constructor';
import { isArray, isFunction, promiseResolve } from '.';
import { collectionMethodNames, errHandler } from '@webdb/core';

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

export type Compose = (
  context: MiddleContext,
  next?: () => any | undefined
) => Promise<any>;

export const compose = (middleware: Array<Middle>): Compose => {
  if (!isArray(middleware)) {
    throw errHandler('Middleware stack must be an array!');
  }
  if (!middleware.length) return (cb: any) => promiseResolve(cb);
  for (const fn of middleware) {
    if (!isFunction(fn))
      throw errHandler('Middleware must be composed of functions!');
  }

  type middleFn = Middle | undefined;
  return function (context: MiddleContext, next?: () => any | undefined) {
    // debugger;
    let index = -1;
    return dispatch(0);
    function dispatch(i: number): Promise<any> {
      if (i < index)
        return Promise.reject(errHandler('next() called multiple times'));
      index = i;
      let fn: (
        context: MiddleContext,
        fn?: () => Promise<any> | undefined
      ) => any = middleware[i];
      if (i === middleware.length) (fn as middleFn) = next;
      if (!fn) {
        return Promise.resolve(context);
      }
      try {
        return Promise.resolve(fn(context, dispatch.bind(null, i + 1)));
      } catch (error) {
        return Promise.reject(errHandler);
      }
    }
  };
};
