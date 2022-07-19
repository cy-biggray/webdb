import { qryManagerInstance, ModelType } from '.';
import { warn } from './warning';
export const executeProxyHandle = {
  get(target: qryManagerInstance, key: string, receiver: any) {
    console.log('proxy::Get',target.hasOwnProperty(key)?true:false, target, key, receiver);
    const { _qryApp } = target;
    const { config } = _qryApp;
    switch (config.mddel) {
      case ModelType.WORKER:
        break;
      case ModelType.NORMAL:
        break;
      default:
      // normal
    }
    return Reflect.get(target, key, receiver);
  },
  set(target:qryManagerInstance,key:string,value:any) {
    console.log("setttttt.....",target,key,value)
    __DEV__ && warn('不能修改方法');
    return false;
  },
  has() {
    return true;
  }
};
