import { noop } from './noop';

export type PromiseResolve<T = unknown> = (value: T | PromiseLike<T>) => void;
export type PromiseReject = (reason?: unknown) => void;

export const promise = <T = unknown>(
  cb: (resolve: PromiseResolve<T>, reject: PromiseReject) => void
): Promise<T> => {
  return new Promise<T>(cb);
};

export const promiseAll = <T = unknown>(
  promises: Array<T | PromiseLike<T>>
): Promise<T[]> => Promise.all(promises);

export function promiseResolve(): Promise<void>;
export function promiseResolve<T>(value: T | PromiseLike<T>): Promise<T>;
export function promiseResolve<T>(value?: T | PromiseLike<T>) {
  return Promise.resolve(value);
}

export const promiseReject = <T = unknown>(value: T): Promise<never> =>
  Promise.reject(value);
export const promiseNoop = <T = unknown>(): Promise<T> =>
  promise<T>(
    noop as (resolve: PromiseResolve<T>, reject: PromiseReject) => void
  );
