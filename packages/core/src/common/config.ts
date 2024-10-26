import { isFunction } from '@dswda/shared';
import { UseModel } from './enum';
import { DefaultStore } from '../builtInStore';

class CommonConfig {
  catchCount = 5; // 缓存store数量
  errHandler: Function | undefined; // 全局异常捕获器
  warnHandler: Function | undefined;
  model = UseModel.NORMAL; // 默认process使用模式
  // model= UseModel.WORKER // 默认process使用模式
  storeType = DefaultStore; // 默认storeType

  execWarn(message: any, type: any) {
    // todo... 需要上层补充调用栈信息
    if (!isFunction(this.warnHandler)) return false;
    this.warnHandler!(message, type);
  }

  execError(message: any, type: any) {
    // todo... 需要上层补充调用栈信息
    if (!isFunction(this.errHandler)) return false;
    this.errHandler!(message, type);
  }
}

export { CommonConfig };

let activeCOnfig: CommonConfig | null = null;

function init(): CommonConfig {
  if (activeCOnfig) {
    return activeCOnfig;
  }
  activeCOnfig = new CommonConfig();
  return activeCOnfig;
}

export default init();
