import { CommonConfig } from './common/config';
import { activeStore } from '.';
import { DB } from '@dswda/types';
export function warn(...args: Array<any>) {
  /**
   *   1. 全局的errhandle
   *   2. 如果其他地方需要，也可以抛给其他业务组
   *   3. 后续如果是多任务切换的话，那么这儿会拿到currentActiveDb对象，去精确定向抛出
   */
  __DEV__ && console.warn(args && args.join(','));
  CommonConfig.config.warnHandler!(args! && args!.join(','), activeStore as DB);
  return (args! && args!.join(',')) || '';
}
export function err(...args: Array<any>) {
  __DEV__ && console.error(...args);
  CommonConfig.config.errHandler!(args! && args!.join(','), activeStore as DB);
  return (args! && args!.join(',')) || '';
}
