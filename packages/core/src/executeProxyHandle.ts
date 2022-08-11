import { qryManagerInstance } from '.';
import { warn } from './warning';
export const executeProxyHandle = {
  get(target: qryManagerInstance, key: string, receiver: any) {
    // todo...1. 收集请求 2.workerPool分发
    if (key === '_qryApp') return {};
    return Reflect.get(target, key, receiver);
  },
  set(target: qryManagerInstance, key: string, value: any) {
    __DEV__ && target[key]
      ? warn(`${key}无法修改为${value}`)
      : warn(`不能自定义方法`);
    return false;
  },
  has() {
    return true;
  }
};
