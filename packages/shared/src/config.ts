import { isFunction, storeType } from '@dswda/shared';
import { UseModel } from '@dswda/types';

const DEFAULT_STORE = ['indexeddb', 'localdb'];

class Config {
  catchCount = 5; // 缓存store数量
  model = UseModel.NORMAL; // 默认process使用模式
  private warnHandlerList: Array<Function> = [];
  private errHandlerList: Array<Function> = [];
  builtInStore = true; // 内置store开关。 false时，不加载内置store
  sql = false;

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
      this.errHandlerList.push(fn as Function);
    }
  }

  get errHandler() {
    return undefined;
  }

  set warnHandler(fn: Function | undefined) {
    if (isFunction(fn)) {
      this.warnHandlerList.push(fn as Function);
    }
  }

  get warnHandler() {
    return undefined;
  }

  execWarn(message: any, type?: any) {
    // todo... 需要上层补充调用栈信息
    if (!this.warnHandlerList.length) return false;
    this.warnHandlerList.forEach(handler => handler(message, type));

    this.warnHandler!(message, type);
  }

  execError(message: any, type?: any) {
    // todo... 需要上层补充调用栈信息
    if (!this.errHandlerList.length) return false;
    this.errHandlerList.forEach(handler => handler(message, type));

    this.errHandler!(message, type);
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
