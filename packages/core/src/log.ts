import { config } from '@dswda/shared';
export function warn(message: any, type?: any) {
  __DEV__ && console.warn(message, type);
  config.warnHandler && config.warnHandler(message, type);
}
export function err(message: any, type?: any) {
  __DEV__ && console.error(message, type);
  config.errHandler && config.errHandler(message, type);
}
