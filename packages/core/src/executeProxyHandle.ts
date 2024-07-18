import { AbstractDatabaseOptional } from '.';
import { warn } from './warning';
export const executeProxyHandle = {
  get(target: AbstractDatabaseOptional, key: string, receiver: any) {
    if (key === '_qryApp') return {};
    return Reflect.get(target, key, receiver);
  },
  set(target: AbstractDatabaseOptional, key: string, value: any) {
    __DEV__ && target[key]
      ? warn(`${key}无法修改为${value}`)
      : warn(`不能自定义方法`);
    return false;
  },
  has() {
    return true;
  }
};
