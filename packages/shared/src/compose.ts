import { Middle } from '@webdb/core/src/constructor';
import { isArray, isFunction } from '.';
import { errHandler } from '@webdb/core';

export type MiddleContextType = {
  type: 'request' | 'response';
  request: {
    type: string;
    data: any;
  };
};

export const compose = (middleware: Array<Middle>): any => {
  if (!isArray(middleware)) {
    throw errHandler('Middleware stack must be an array!');
  }
  if (!middleware.length) return;
  for (const fn of middleware) {
    if (!isFunction(fn))
      throw errHandler('Middleware must be composed of functions!');
  }

  type middleFn = Middle | undefined;
  return function (context: MiddleContextType, next: () => any | undefined) {
    // debugger;
    let index = -1;
    return dispatch(0);
    function dispatch(i: number): Promise<any> {
      if (i < index)
        return Promise.reject(errHandler('next() called multiple times'));
      index = i;
      let fn: (
        context: MiddleContextType,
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
