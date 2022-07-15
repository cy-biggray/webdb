export const err = (str: string): void => {
  // todo... 全局errhandle 进行抛出
  throw new Error(str || 'err');
};
