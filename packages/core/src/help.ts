import { Middle, PluginObj, StoreMeta } from './constructor';
import {
  isObject,
  isFunction,
  isString,
  getLength,
  isUnf,
  isArray
} from '@webdb/shared';
import { warn } from './warning';
import {
  SelectType,
  validType,
  UpdateType,
  DeleteType,
  InsertType
} from './valid.d';
import { VALID_RETURN_TYPE } from './enum';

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

export function normalizeSelect(qry?: SelectType | string): validType {
  let obj: validType = {};
  if (!qry || (isObject(qry) && !(qry as SelectType).from)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: 'qry不存在或者没有from'
    };
    return obj;
  }
  if (isString(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: {
        from: qry
      }
    };
    return obj;
  }
  if (isObject(qry) && getLength(qry) === 1 && (qry! as SelectType).from) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: qry
    };
    return obj;
  }
  return {
    type: VALID_RETURN_TYPE.PARAM,
    data: isObject(qry) ? qry : {}
  };
}

export function normalizeUpdate(qry: UpdateType) {
  let obj: validType = {};
  if (!qry.from || !qry.set || !isObject(qry.set)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数不存在或者缺少from或者缺少set'
    };
    return obj;
  }
  if (!qry.where) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: qry
    };
    return obj;
  }
  return (obj = {
    type: VALID_RETURN_TYPE.PARAM,
    data: qry
  });
}
export function normalizeDelete(qry?: DeleteType | string) {
  let obj: validType = {};
  if (isUnf(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数不正确'
    };
    return obj;
  }
  if (isString(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: {
        from: qry
      }
    };
    return obj;
  }
  if (!isObject(qry!) || !(qry as DeleteType)!.from) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: {}
    };
    return obj;
  }
  if (isUnf((qry as DeleteType)?.where)) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: qry
    };
    return obj;
  }
  return (obj = {
    type: VALID_RETURN_TYPE.PARAM,
    data: qry
  });
}

export function normalizeInsert(qry: InsertType): validType {
  let obj: validType = {};
  if (!isObject(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数类型不正确'
    };
    return obj;
  }
  if (!qry.into || !qry.values) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数缺少into或者values'
    };
    return obj;
  }
  if (!isArray(qry.values)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数类型不正确'
    };
    return obj;
  }
  return obj;
}
