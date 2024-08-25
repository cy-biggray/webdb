import { isFunction } from '@dswda/shared';
import { errHandler as coreErrHandler } from '@dswda/core';

let acceptErrhandle: (err: any) => any, acceptWarnhandle: (err: any) => any;

export function errHandle(err: any) {
  isFunction(acceptErrhandle) && acceptErrhandle(err);
  coreErrHandler(err);
  console.error(err);
}
export function warnHandle(err: any) {
  isFunction(acceptWarnhandle) && acceptWarnhandle(err);
  console.error(err);
}

export function registerErrhandle(fn: (err: any) => any) {
  if (isFunction(fn)) {
    acceptErrhandle = fn;
  }
}
export function registerWarnhandle(fn: () => any) {
  if (isFunction(fn)) {
    acceptWarnhandle = fn;
  }
}
export const CommonConfig = { registerErrhandle, registerWarnhandle };
