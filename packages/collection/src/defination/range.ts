import { isObject } from '@webdb/shared';
import { WhereMeta } from '../operation/where';
import { WHERE_FIELD_OPRATION } from '../operation/where/enum';

export function createRange(obj: WhereMeta): IDBKeyRange | null {
  let keyRange: IDBKeyRange | null;

  const { attr, value } = obj || {};
  if (!isObject(obj) || !attr || !value) return null;

  switch (attr) {
    case WHERE_FIELD_OPRATION.BETWEEN:
      keyRange = IDBKeyRange.bound(value[0], value[1], false, false);
      break;
    case WHERE_FIELD_OPRATION.GREATER_THAN:
      keyRange = IDBKeyRange.lowerBound(value, true);
      break;
    case WHERE_FIELD_OPRATION.GREATER_THAN_EQUAL_TO:
      keyRange = IDBKeyRange.lowerBound(value, false);
      break;
    case WHERE_FIELD_OPRATION.LESS_THAN:
      keyRange = IDBKeyRange.upperBound(value, false);
      break;
    case WHERE_FIELD_OPRATION.LESS_THAN_EQUAL_TO:
      keyRange = IDBKeyRange.upperBound(value, true);
      break;
    case WHERE_FIELD_OPRATION.EQUAL:
      keyRange = IDBKeyRange.only(value);
      break;
    default:
      /**
       * 如果都不满足则全部都查询
       * 1. 里面包含特殊操作符 like,in等
       * 2. 确实没有操作符
       */
      keyRange = null;
      break;
  }
  return keyRange;
}
