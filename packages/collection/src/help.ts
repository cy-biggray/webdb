import { Table, DataBase } from '@webdb/core';
import {
  getLength,
  hasOwn,
  isArray,
  isBaseType,
  isObject,
  isString,
  isUnf
} from '@webdb/shared';
import {
  DeleteType,
  joinMeta,
  SelectType,
  UpdateType,
  PromiseSettledResult,
  PromiseFulfilledResult
} from './operation';
import { QUERY_PARAMS_RETURN_TYPE } from './enum';
import {
  WhereMeta,
  WhereQry,
  WhereQryArray,
  WhereQryObj,
  WhereQryValueObj
} from './operation/where';
import { queryParams } from './types/help';

/**
 * @param tables Table
 * @returns
 * 1. 判断表格是否存在，不存在则创建，
 * 2. 判断表结构是否一致，不一致删除老数据，添加新的表结构
 */
export const validateTableExist = (tables: Array<Table> | undefined) => {
  return tables;
};

export const validateParams = (qry: DataBase) => {
  // todo...
  console.log('1. 验证是否有传参 2. 验证db是否存在 3. 验证table是否存在', qry);
  return true;
};

export function normalizeParm(qry: DataBase) {
  if (!qry || qry.dname) return false;
}
// 请求参数
type queryParamsType = {
  type: QUERY_PARAMS_RETURN_TYPE;
  data: queryParams;
};

export function validateSelect(qry?: SelectType | string): queryParamsType {
  let obj: queryParamsType;
  if (!qry && !isString(qry) && !isObject(qry)) {
    return (obj = {
      type: QUERY_PARAMS_RETURN_TYPE.ERR,
      data: { from: '' }
    });
  }
  if (isString(qry)) {
    // 只有一个from
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.UNDEF,
      data: {
        from: qry as string,
        tables: [qry],
        baseT: qry as string
      }
    };
    return obj;
  }

  qry = qry as SelectType;

  if (!qry.from) {
    return (obj = {
      type: QUERY_PARAMS_RETURN_TYPE.ERR,
      data: { from: '' }
    });
  }
  const tables = [qry.from];
  if (isExistJoinQry(qry)) {
    qry.join?.forEach(item => {
      if (item.name) {
        tables.push(item.name);
      }
    });
  }
  if (!qry.where!) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.UNDEF,
      data: {
        from: '',
        ...qry,
        baseT: qry.from,
        tables
      } as queryParams
    };
    return obj;
  }
  obj = {
    type: QUERY_PARAMS_RETURN_TYPE.PARAM,
    data: isObject(qry)
      ? ({
          from: '',
          ...qry,
          baseT: qry.from,
          tables
        } as queryParams)
      : { from: '' }
  };
  return obj;
}

export function validateUpdate(qry: UpdateType) {
  let obj: queryParamsType;
  if (!qry.from || !qry.set || !isObject(qry.set)) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.ERR,
      data: { from: '' }
    };
    return obj;
  }
  if (!qry.where) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.UNDEF,
      data: qry as queryParams
    };
    return obj;
  }
  return (obj = {
    type: QUERY_PARAMS_RETURN_TYPE.PARAM,
    data: qry as queryParams
  });
}

/**
 * @param qry
 * @returns
 */
export function validateDelete(qry?: DeleteType | string): queryParamsType {
  let obj: queryParamsType;
  if (isUnf(qry)) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.ERR,
      data: { from: '' }
    };
    return obj;
  }
  if (isString(qry)) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.UNDEF,
      data: {
        from: qry as string
      }
    };
    return obj;
  }
  if (!isObject(qry!) || !(qry as DeleteType)!.from) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.UNDEF,
      data: { from: '' }
    };
    return obj;
  }
  if (isUnf((qry as DeleteType)?.where)) {
    obj = {
      type: QUERY_PARAMS_RETURN_TYPE.UNDEF,
      // @ts-ignore
      data: qry
    };
    return obj;
  }
  return (obj = {
    type: QUERY_PARAMS_RETURN_TYPE.PARAM,
    // @ts-ignore
    data: qry
  });
}

export const noop = (...args: any) => args;

export function validateWhereFields(value: Array<any> | string | undefined) {
  return isUnf(value)
    ? []
    : isString(value)
    ? [value]
    : isArray(value)
    ? value
    : [];
}
export function isExistJoinQry(qry: any) {
  if (hasOwn(qry, 'join') && isArray(qry.join) && getLength(qry.join)) {
    return true;
  } else {
    return false;
  }
}

/**
 * 找到和本地打开的store相关的条件
 * @param param0
 * @param WhereQry
 * @returns
 */
export function tableWhereCondition(storeName: string, WhereQry: WhereQry) {
  const whereList: WhereQry = [];
  const metaCondition = (whereItem: WhereQryObj) => {
    const obj: Record<string, any> = {};
    function getReg() {
      return new RegExp(`(${storeName})\\.\\w+(\\(\\d+\\))?`, 'g');
    }
    // todo... 没有判断字段是否是store中真实存在的  storeExistField(store, 'age')
    for (const key in whereItem) {
      // 多表where，仅支持 tb1.a = tb2.a ;不支持a=1 因为没有做判断
      if (
        getReg().test(key) ||
        getReg().test((whereItem[key] as WhereQryValueObj).value)
      ) {
        obj[key] = whereItem[key];
      }
    }
    return obj;
  };
  for (let index = 0; index < (WhereQry as WhereQryArray).length; index++) {
    const element = WhereQry[index];
    const metaObj = metaCondition(element);
    if (getLength(metaObj)) {
      whereList.push(metaObj);
    }
  }
  return whereList;
}

export function isExistParm(where: any) {
  if (!where || !isArray(where) || !getLength(where)) {
    return { type: QUERY_PARAMS_RETURN_TYPE.UNDEF, data: [] };
  }
  return { type: QUERY_PARAMS_RETURN_TYPE.PARAM, data: where };
}

/**
 *
 * @param where 相关的where条件
 * @param tables 表集合
 * @returns {joinWhere:联合条件, simpleWhere:简单条件}
 */
export function splitWhere(where: WhereQry, tables: Array<string>) {
  const simpleWhere: any = [];
  const joinWhere: Array<joinMeta> = [];
  const tableJoinWhere = function (whereItem: WhereMeta) {
    const joinTableWhereReg = new RegExp(
      `(${tables.join('|') || '\\w+'})\\.\\w+`
    );
    return joinTableWhereReg.test(whereItem.value);
  };
  for (let index = 0; index < (where as WhereQryArray).length; index++) {
    const whereMeta = where[index];
    if (!isObject(whereMeta)) continue;
    const simpleWhereItem = {};
    const joinWhereItem = {};
    for (const key in whereMeta) {
      const element = whereMeta[key];
      if (tableJoinWhere(element)) {
        joinWhereItem[key] = whereMeta[key];
      } else {
        simpleWhereItem[key] = whereMeta[key];
      }
    }
    getLength(joinWhereItem) && joinWhere.push(joinWhereItem);
    getLength(simpleWhereItem) && simpleWhere.push(simpleWhereItem);
  }
  return { joinWhere, simpleWhere };
}

export const getNakedValue = (value: string) => {
  if (!value || !isBaseType(value) || !isString(value)) return '';
  return value.split('.').pop();
};
export const getNakedKV = (value: string): { key: string; value: string } => {
  const list = value.split('.');
  if (getLength(list) <= 1) {
    return {
      key: '',
      value: list[0]
    };
  } else {
    return {
      key: list[0],
      value: list[1]
    };
  }
};
export const getPromoseSettledResult = (
  data: Array<PromiseSettledResult<any>>
) => {
  if (!isArray(data)) return [];
  const result = [];
  for (let index = 0; index < data.length; index++) {
    const element = data[index];
    if (hasOwn(element, 'value')) {
      result.push(...(element as PromiseFulfilledResult<any>).value);
    } else {
      result.push(element);
    }
  }
  return result;
};
