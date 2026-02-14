import { isArray, isFunction } from './utils';
import { Middle, Context, Next } from './middle';

import { errHandle } from './log';

export type Compose = (context: Context, next?: Next) => Promise<Context>;

export const compose = (middleware: Array<Middle>): Compose => {
  if (!isArray(middleware)) {
    throw errHandle('Middleware stack must be an array!');
  }
  if (!middleware.length) return (context: Context) => Promise.resolve(context);
  for (const fn of middleware) {
    if (!isFunction(fn))
      throw errHandle('Middleware must be composed of functions!');
  }
  return function (context: Context, next?: Next) {
    let index = -1;
    return dispatch(0);
    function dispatch(i: number): Promise<Context> {
      if (i < index) {
        return Promise.reject(errHandle('next() called multiple times'));
      }

      index = i;
      const fn = middleware[i];
      if (i === middleware.length) {
        return next ? next() : Promise.resolve(context);
      }
      if (!fn) {
        return Promise.resolve(context);
      }
      try {
        fn(context, dispatch.bind(null, i + 1));
        return Promise.resolve(context);
      } catch (error) {
        errHandle('An error occurred during middle execution', error);
        return Promise.reject(error);
      }
    }
  };
};
