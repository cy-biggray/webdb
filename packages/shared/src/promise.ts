import { noop } from './noop';

export type PromiseResolve<T = any> = (value: T | PromiseLike<T>) => void;
export type PromiseReject = (reason?: any) => void;

export const promise = <T = any>(
  cb: (resolve: PromiseResolve<T>, reject: PromiseReject) => void
) => {
  return new Promise<T>(cb);
};

export const promiseAll = <T = any>(promises: any) => Promise.all<T>(promises);

export const promiseResolve = <T = any>(value?: T) => Promise.resolve(value);

export const promiseReject = <T = any>(value: T) => Promise.reject(value);
export const promiseNoop = () => {
  return promise(noop);
};
