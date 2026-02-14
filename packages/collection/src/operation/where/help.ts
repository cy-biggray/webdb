import { WhereField, WhereUple } from '@dswda/types';
import { clone, isObject, isString } from '@dswda/shared';

export type WhereRaw = {
  k: string;
  v: string;
  attr: WhereField;
  kStore: string | undefined;
  vStore: string | undefined;
  originValue?: unknown; // 原值，当不是多表条件查询时(tb1.id= tb2.age)
};

export const WhereUpleToRaw = (
  whereUple: WhereUple,
  storeName: string
): Array<WhereRaw> => {
  const rawList: Array<WhereRaw> = [];
  if (!isObject(whereUple)) return [];

  function joinKey(key: string, info: WhereRaw) {
    if (/\w+\.\w/i.test(key)) {
      const keys = key.split('.');
      const kStore = keys.shift();
      const k = keys.shift();
      info.k = k!;
      info.kStore = kStore;
    } else {
      info.k = key;
      info.kStore = storeName;
    }
    return info;
  }

  for (const key in whereUple) {
    if (!key) continue;
    const value: WhereRaw = {
      k: '',
      v: '',
      attr: WhereField.EQUAL,
      kStore: undefined,
      vStore: undefined
    };
    joinKey(key, value);
    value.attr = whereUple[key].attr;
    computeVStoreValue(value, whereUple[key]);
    rawList.push(clone(value));
  }
  function computeVStoreValue(
    info: WhereRaw,
    whereUpleValue: {
      [name in keyof WhereUple[string]]: WhereUple[string][name];
    }
  ) {
    info.attr = whereUpleValue.attr;
    if (
      typeof whereUpleValue.value === 'string' &&
      /\w+\.\w/i.test(whereUpleValue.value)
    ) {
      const keys = whereUpleValue.value.split('.');
      const vStore = keys.shift();
      const v = keys.shift();
      info.v = v || '';
      info.vStore = vStore;
      return info;
    }
    if (
      typeof whereUpleValue.value === 'string' &&
      /['"`]\w+['"`]/.test(whereUpleValue.value)
    ) {
      info.vStore = '';
      info.v = '';
      info.originValue = whereUpleValue.value.replace(/['"`]/gim, '');
      return info;
    }
    // 暂时不支持等号右侧区分正常的字符|表字段
    info.vStore = '';
    info.v = '';
    info.originValue = whereUpleValue.value;
    return info;
  }
  return rawList;
};
/**
 * 获取对象的第一个值
 * @param obj
 * @param del 是否删除第一个值
 * @returns
 */
export const extractTheFirstValueOfWhere = (
  whereUple: WhereUple,
  del = false
): WhereRaw => {
  const value: WhereRaw = {
    k: '',
    v: '',
    attr: WhereField.EQUAL,
    kStore: undefined,
    vStore: undefined
  };
  if (!isObject(whereUple)) return value;
  for (const key in whereUple) {
    if (key) {
      value.k = key.split('.').pop()!;
      value.kStore = key.split('.').shift();
      value.v = isString(whereUple[key].value)
        ? (whereUple[key].value as string)
        : '';
      value.vStore = isString(whereUple[key].value)
        ? (whereUple[key].value as string).split('.').shift()
        : '';
      del && delete whereUple[key];
      return value;
    }
  }
  return value;
};
