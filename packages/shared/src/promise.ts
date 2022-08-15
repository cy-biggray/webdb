import { noop } from './noop';
export const promise = (
  cb: (resolve?: (value?: any) => void, reject?: (reason?: any) => void) => any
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
