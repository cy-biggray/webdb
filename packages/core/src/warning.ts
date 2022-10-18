import { globlaCommonConfig } from './common/config';
import { activeStore, DB } from '.';
export function warn(name: string, ...args: any) {
  /**
   * todo...
   *   1. 这儿要把报错抛给全局的errhandle
   *   2. 如果其他地方需要，也可以抛给其他业务组
   *   3. 后续如果是多任务切换的话，那么这儿会拿到currentActiveDb对象，去精确定向抛出
   *   等等。。。
   */
  console.warn(name, args && args.join(','));
  // errHandle('warn', name, args && args.join(','));
  globlaCommonConfig.errHandler(
    name + args! && args!.join(','),
    activeStore as DB,
    'warn'
  );
}
export function err(name: string, args?: Array<any>) {
  /**
   * todo...
   *   1. 这儿要把报错抛给全局的errhandle
   *   2. 如果其他地方需要，也可以抛给其他业务组
   *   3. 后续如果是多任务切换的话，那么这儿会拿到currentActiveDb对象，去精确定向抛出
   *   等等。。。
   */
  console.error(name, args && args.join(','));
  globlaCommonConfig.warnHandle(
    name + args! && args!.join(','),
    activeStore as DB,
    'error'
  );
}
