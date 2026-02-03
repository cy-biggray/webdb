import { isFunction } from './utils';
import config from './config';

/**
 * @param reset [message,...resetParam] message:info resetParam:剩余参数
 * @returns
 */
let acceptErrhandle = function (...reset: Array<any>) {
  __DEV__ && console.error.apply(console, reset);
};

/**
 * @param reset [message,...resetParam] message:info resetParam:剩余参数
 * @returns
 */
let acceptWarnhandle = function (...reset: Array<any>) {
  __DEV__ && console.warn.apply(console, reset);
};

export function errHandle(message: string, ...reset: Array<any>) {
  reset.unshift(message);
  if (isFunction(acceptErrhandle)) {
    acceptErrhandle.apply(undefined, reset);
  }
  config.execError.apply(config, reset);
}
export function warnHandle(message: string, ...reset: Array<any>) {
  reset.unshift(message);
  if (isFunction(acceptWarnhandle)) {
    acceptWarnhandle.apply(undefined, reset);
  }
  config.execWarn.apply(config, reset);
}

export function registerErrhandle(fn: (...reset: Array<any>) => any) {
  if (isFunction(fn)) {
    acceptErrhandle = fn;
  }
}
export function registerWarnhandle(fn: (...reset: Array<any>) => any) {
  if (isFunction(fn)) {
    acceptWarnhandle = fn;
  }
}
export const CommonConfig = { registerErrhandle, registerWarnhandle };
