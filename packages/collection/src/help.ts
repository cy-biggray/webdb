import { Table, DataBase, FieldType, JoinType } from '@webdb/core';
import {
  clone,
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
import { __internalTableField } from './common/config';
import { queryOptions, SelectOption } from './operation/select';

/**
 * @param tables Table
 * @returns
 * 1. 判断表格是否存在，不存在则创建，
 * 2. 判断表结构是否一致，不一致删除老数据，添加新的表结构
 */
export const validateTableExist = (tables: Array<Table> | undefined) => {
  const internalTableMap: Table = {
    name: __internalTableField,
    fields: [
      {
        name: 'table',
        type: FieldType.text
      }
    ]
  };
  tables?.push(internalTableMap);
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

export function checkSelectOptions(
  qry: queryOptions
): SelectOption | undefined {
  if (!qry || !isObject(qry)) return undefined;
  const option = clone(qry);
  if (!qry.from) {
    return undefined;
  }
  const tables = qry.from.split(',');
  option._tables = tables.slice(0).map(table => {
    !option.tMap && (option.tMap = new Map());
    option.tMap.set(table, true);
    return table;
  });
  option.from = tables[0]!;
  if (qry.join?.length) {
    qry.join.forEach(join => {
      join &&
        join.name &&
        option._tables.push(join.name) &&
        option.tMap.set(join.name, true);
    });
  }
  if (tables.length > 1) {
    !option.join && (option.join = []);
    for (let index = 0; index < tables.length; index++) {
      const table = tables[index];
      option.join.push({ name: table, type: JoinType.INNER_JOIN });
    }
  }
  return option;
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
