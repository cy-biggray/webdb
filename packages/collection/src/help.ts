import { Table, DataBase } from '@webdb/core';
import { isArray, isObject, isString, isUnf } from '@webdb/shared';
import { DeleteType } from './operation';
import { DELETE_TYPE } from './enum';

/**
 * @param tables Table
 * @returns
 * 1. 判断表格是否存在，不存在则创建，
 * 2. 判断表结构是否一致，不一致删除老数据，添加新的表结构
 */
export const validTableExist = (tables: Array<Table> | undefined) => {
  console.log('lxh---validTableExist', tables);
  return tables;
};

export const validParams = (qry: DataBase) => {
  // todo...
  console.log('1. 验证是否有传参 2. 验证db是否存在 3. 验证table是否存在', qry);
  return true;
};

export function normalizeParm(qry: DataBase) {
  if (!qry || qry.dname) return false;
}

type deleteParm = {
  type?: DELETE_TYPE;
  data?: any;
};
/**
 * @param qry
 * @returns
 */
export function validDeleteParam(qry?: DeleteType | string) {
  let obj: deleteParm = {};
  if (isUnf(qry)) {
    obj = {
      type: DELETE_TYPE.ERR,
      data: {}
    };
    return obj;
  }
  if (isString(qry)) {
    obj = {
      type: DELETE_TYPE.UNDEF,
      data: {
        from: qry
      }
    };
    return obj;
  }
  if (!isObject(qry!) || !(qry as DeleteType)!.from) {
    obj = {
      type: DELETE_TYPE.UNDEF,
      data: {}
    };
    return obj;
  }
  if (
    isUnf((qry as DeleteType)?.where) ||
    !isObject((qry as DeleteType)!.where!)
  ) {
    obj = {
      type: DELETE_TYPE.UNDEF,
      data: {}
    };
    return obj;
  }
  return (obj = {
    type: DELETE_TYPE.PARAM,
    data: qry
  });
}

export const noop = () => {};

export function validWhereFields(value: Array<any> | string | undefined) {
  return isUnf(value)
    ? []
    : isString(value)
    ? [value]
    : isArray(value)
    ? value
    : [];
}
