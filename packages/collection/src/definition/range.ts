import { isObject } from '@dswda/shared';
import { WhereField, WhereMeta } from '@dswda/types';

export function createRange(obj: WhereMeta): IDBKeyRange | null {
  let keyRange: IDBKeyRange | null;

  const { attr, value } = obj || {};
  if (!isObject(obj) || !attr || value === undefined) return null;

  switch (attr) {
    case WhereField.BETWEEN:
      if (!Array.isArray(value) || value.length !== 2) {
        return null;
      }
      keyRange = IDBKeyRange.bound(value[0], value[1], false, false);
      break;
    case WhereField.GREATER_THAN:
      keyRange = IDBKeyRange.lowerBound(value, true);
      break;
    case WhereField.GREATER_THAN_EQUAL_TO:
      keyRange = IDBKeyRange.lowerBound(value, false);
      break;
    case WhereField.LESS_THAN:
      keyRange = IDBKeyRange.upperBound(value, true);
      break;
    case WhereField.LESS_THAN_EQUAL_TO:
      keyRange = IDBKeyRange.upperBound(value, false);
      break;
    case WhereField.EQUAL:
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
