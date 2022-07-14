export const promise = (cb: () => any): Promise<any> => new Promise(cb);

export const promiseAll = (promises: Array<Promise<any>>): Promise<any> =>
  Promise.all(promises);

export const promiseResolve = (value: any): Promise<any> =>
  Promise.resolve(value);
