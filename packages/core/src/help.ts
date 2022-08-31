import { Middle, PluginObj, StoreMeta } from './constructor';
import { isObject, isFunction } from '@webdb/shared';
import { warn } from './warning';

export function validateStore(store: StoreMeta) {
  if (!isObject(store)) return false;
  if (!store?.name) return false;
  if (!isObject(store?.instance)) return false;
  return true;
}

export function validateMiddle(middle: Middle): boolean {
  if (!isObject(middle)) {
    __DEV__ && warn('middle 格式不正确');
    return false;
  }
  if (!middle.name || !isFunction(middle)) {
    __DEV__ && warn('middle name不存在或不是一个函数');
    return false;
  }
  return true;
}

export function validatePlugin(plugin: PluginObj) {
  if (!plugin.name) {
    __DEV__ && warn('plugin name不存在或者为空');
    return false;
  }
  if (!plugin.type || !isFunction(plugin.instance)) {
    __DEV__ && warn('type或者instance不存在');
    return false;
  }
  return true;
}

export function validSelectParam(qry: undefined): undefined | object {
  return undefined;
}
