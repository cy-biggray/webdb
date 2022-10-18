import { Middle } from '@webdb/core/src/constructor';
import { isArray, errHandle, isFunction } from '.';

export const compose = (middleware: Array<Middle>): any => {
  if (!isArray(middleware)) errHandle('Middleware stack must be an array!');
  if (!middleware.length) return;
  for (const fn of middleware) {
    if (!isFunction(fn)) errHandle('Middleware must be composed of functions!');
  }

  type middleFn = Middle | undefined;
  return function (
    context: Record<string, object>,
    next: () => any | undefined
  ) {
    // debugger;
    let index = -1;
    return dispatch(0);
    function dispatch(i: number): Promise<any> {
      if (i < index)
        return Promise.reject(errHandle('next() called multiple times'));
      index = i;
      let fn: (
        context: Record<string, object>,
        fn?: () => Promise<any> | undefined
      ) => any = middleware[i];
      if (i === middleware.length) (fn as middleFn) = next;
      if (!fn) return Promise.resolve();
      try {
        return Promise.resolve(fn(context, dispatch.bind(null, i + 1)));
      } catch (error) {
        return Promise.reject(errHandle);
      }
    }
  };
};
