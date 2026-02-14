import { isFunction } from './utils';
import storeType from './StoreType';
import { UseModel } from '@dswda/types';

type ConfigHandler = (message: string, ...args: Array<unknown>) => void;
type SqlDataSource = unknown;

class Config {
  cacheCount = 5; // 缓存store数量
  model = UseModel.NORMAL; // 默认process使用模式
  private warnHandlerList: Array<ConfigHandler> = [];
  private errHandlerList: Array<ConfigHandler> = [];
  private storeManager: {
    list: () => string[];
    del: (name: string) => boolean;
  } = storeType;

  builtInStore = true; // 内置store开关。 false时，不加载内置store
  lock = false; // 是否加锁
  sqlDataSource: SqlDataSource; // sql语句执行时的数据源

  constructor() {
    Object.freeze(true);
  }

  bindStoreType(
    target: { list: () => string[]; del: (name: string) => boolean } | null
  ) {
    if (target) {
      this.storeManager = target;
    }
    return this;
  }

  getStore() {
    return this.storeManager.list();
  }

  removeStore(name: string) {
    return this.storeManager.del(name);
  }

  set errHandler(fn: ConfigHandler | undefined) {
    if (isFunction(fn)) {
      this.errHandlerList.push(fn);
    }
  }

  get errHandler() {
    return undefined;
  }

  set warnHandler(fn: ConfigHandler | undefined) {
    if (isFunction(fn)) {
      this.warnHandlerList.push(fn);
    }
  }

  get warnHandler() {
    return undefined;
  }

  /**
   * @param reset [message,...resetParam] message:info resetParam:剩余参数
   * @returns
   */
  execWarn(message: string, ...rest: Array<unknown>) {
    // 需要上层补充调用栈信息
    if (!this.warnHandlerList.length) return false;
    this.warnHandlerList.forEach(handler => handler(message, ...rest));
  }

  /**
   * @param reset [message,...resetParam] message:info resetParam:剩余参数
   * @returns
   */
  execError(message: string, ...rest: Array<unknown>) {
    // 需要上层补充调用栈信息
    if (!this.errHandlerList.length) return false;
    this.errHandlerList.forEach(handler => handler(message, ...rest));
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
