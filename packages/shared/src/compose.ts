import { isArray, isFunction } from './utils';
import { promiseResolve } from './promise';
import { Middle, Context } from './middle';

// import { collectionMethodNames, errHandler } from '@dswda/core';
function errHandler(str: string) {
  return str;
}

export type Compose = (
  context: Context,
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
  return function (context: Context, next?: () => any | undefined) {
    // debugger;
    let index = -1;
    return dispatch(0);
    function dispatch(i: number): Promise<any> {
      if (i < index) {
        return Promise.reject(errHandler('next() called multiple times'));
      }

      index = i;
      let fn: Middle = middleware[i];
      if (i === middleware.length) (fn as middleFn) = next;
      if (!fn) {
        return Promise.resolve(context);
      }
      try {
        fn(context, dispatch.bind(null, i + 1));
        return Promise.resolve(context);
      } catch (error) {
        return Promise.reject(errHandler);
      }
    }
  };
};
