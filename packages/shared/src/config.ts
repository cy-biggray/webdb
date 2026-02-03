import { isFunction } from './utils';
import storeType from './StoreType';
import { UseModel } from '@dswda/types';

class Config {
  cacheCount = 5; // 缓存store数量
  model = UseModel.NORMAL; // 默认process使用模式
  private warnHandlerList: Array<Function> = [];
  private errHandlerList: Array<Function> = [];
  builtInStore = true; // 内置store开关。 false时，不加载内置store
  lock = false; // 是否加锁
  sqlDataSource: any; // sql语句执行时的数据源

  constructor() {
    Object.freeze(true);
  }

  getStore() {
    return storeType.list();
  }

  removeStore(name: string) {
    return storeType.del(name);
  }

  set errHandler(fn: Function | undefined) {
    if (isFunction(fn)) {
      this.errHandlerList.push(fn!);
    }
  }

  get errHandler() {
    return undefined;
  }

  set warnHandler(fn: Function | undefined) {
    if (isFunction(fn)) {
      this.warnHandlerList.push(fn!);
    }
  }

  get warnHandler() {
    return undefined;
  }

  /**
   * @param reset [message,...resetParam] message:info resetParam:剩余参数
   * @returns
   */
  execWarn(...reset: Array<any>) {
    // 需要上层补充调用栈信息
    if (!this.warnHandlerList.length) return false;
    this.warnHandlerList.forEach(handler => handler.apply(undefined, reset));
  }

  /**
   * @param reset [message,...resetParam] message:info resetParam:剩余参数
   * @returns
   */
  execError(...reset: Array<any>) {
    // 需要上层补充调用栈信息
    if (!this.errHandlerList.length) return false;
    this.errHandlerList.forEach(handler => handler.apply(undefined, reset));
  }
}

export { Config };

let activeConfig: Config | null = null;

function Create(): Config {
  if (activeConfig) {
    return activeConfig;
  }
  activeConfig = new Config();
  return activeConfig;
}

export default Create();
