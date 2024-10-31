import { config } from '@dswda/shared';
// import { activeStore } from '.';
export function warn(message: any, type?: any) {
  /**
   *   1. 全局的errhandle
   *   2. 如果其他地方需要，也可以抛给其他业务组
   *   3. 后续如果是多任务切换的话，那么这儿会拿到currentActiveDb对象，去精确定向抛出
   */
  __DEV__ && console.warn(message, type);
  config.warnHandler && config.warnHandler(message, type);
}
export function err(message: any, type?: any) {
  __DEV__ && console.error(message, type);
  config.errHandler && config.errHandler(message, type);
}
