import { noop } from './noop';

export type PromiseResolve<T = any> = (value: T | PromiseLike<T>) => void;
export type PromiseReject = (reason?: any) => void;

export const promise = <T = any>(
  cb: (resolve: PromiseResolve<T>, reject: PromiseReject) => void
): Promise<T> => {
  return new Promise<T>(cb);
};

export const promiseAll = <T = any>(promises: any): Promise<T[]> =>
  Promise.all<T>(promises);

export const promiseResolve = <T = any>(value?: T): Promise<T | undefined> =>
  Promise.resolve(value);

export const promiseReject = <T = any>(value: T): Promise<never> =>
  Promise.reject(value);
export const promiseNoop = () => {
  return promise(noop);
};
