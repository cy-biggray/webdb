import { Middle } from '@webdb/core/src/constructor';
import { isArray, err, isFunction } from '.';
/* eslint-disable */

export const compose = (middleware: Array<Middle>): any => {
  if (!isArray(middleware)) err('Middleware stack must be an array!');
  for (const fn of middleware) {
    if (!isFunction(fn)) err('Middleware must be composed of functions!');
  }

  type middleFn = Middle | undefined;
  // todo... context 是工作(crud等) 时的上下文
  return function (context: any, next: () => any | undefined) {
    let index = -1;
    return dispatch(0);
    // function dispatch(t:any | null,i:number):any;
    function dispatch(i: number): Promise<any> {
      if (i < index) return Promise.reject(err('next() called multiple times'));
      index = i;
      // todo...fn的类型待补充
      let fn: any = middleware[i];
      if (i === middleware.length) (fn as middleFn) = next;
      if (!fn) return Promise.resolve();
      try {
        return Promise.resolve(fn(context, dispatch.bind(null, i + 1)));
      } catch (error) {
        return Promise.reject(err);
      }
    }
  };
};
