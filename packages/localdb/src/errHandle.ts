import { isFunction, config } from '@dswda/shared';

let acceptErrhandle: (err: any) => any, acceptWarnhandle: (err: any) => any;

export function errHandle(err: any) {
  isFunction(acceptErrhandle) && acceptErrhandle(err);
  config.execError(err);
  console.error(err);
}
export function warnHandle(err: any) {
  isFunction(acceptWarnhandle) && acceptWarnhandle(err);
  config.execWarn(err);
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
