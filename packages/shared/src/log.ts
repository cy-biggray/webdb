import { isFunction } from './utils';
import config from './config';

type LogMessage = string;
type LogArgs = Array<unknown>;
type LogHandler = (message: LogMessage, ...rest: LogArgs) => void;

/**
 * @param reset [message,...resetParam] message:info resetParam:剩余参数
 * @returns
 */
let acceptErrhandle: LogHandler = function (message, ...rest) {
  __DEV__ && console.error(message, ...rest);
};

/**
 * @param reset [message,...resetParam] message:info resetParam:剩余参数
 * @returns
 */
let acceptWarnhandle: LogHandler = function (message, ...rest) {
  __DEV__ && console.warn(message, ...rest);
};

export function errHandle(message: string, ...rest: LogArgs) {
  if (isFunction(acceptErrhandle)) {
    acceptErrhandle(message, ...rest);
  }
  config.execError(message, ...rest);
}
export function warnHandle(message: string, ...rest: LogArgs) {
  if (isFunction(acceptWarnhandle)) {
    acceptWarnhandle(message, ...rest);
  }
  config.execWarn(message, ...rest);
}

export function registerErrhandle(fn: LogHandler) {
  if (isFunction(fn)) {
    acceptErrhandle = fn;
  }
}
export function registerWarnhandle(fn: LogHandler) {
  if (isFunction(fn)) {
    acceptWarnhandle = fn;
  }
}
export const CommonConfig = { registerErrhandle, registerWarnhandle };
