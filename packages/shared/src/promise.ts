import { noop } from './noop';

export type PromiseResolve = (value?: any) => void;
export type PromiseReject = (reason?: any) => void;

export const promise = (
  cb: (resolve?: PromiseResolve, reject?: PromiseReject) => any
): Promise<any> => new Promise(cb);

export const promiseAll = (promises: Array<Promise<any>>): Promise<any> =>
  Promise.all(promises);

export const promiseResolve = (value: any): Promise<any> =>
  Promise.resolve(value);

export const promiseReject = (value: any): Promise<any> =>
  Promise.reject(value);
export const promiseNoop = () => {
  return promise(noop);
};
