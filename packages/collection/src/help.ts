import { Table, DataBase } from '@webdb/core';
import { getLength, isArray, isObject, isString, isUnf } from '@webdb/shared';
import { DeleteType, SelectType, UpdateType } from './operation';
import { VALID_RETURN_TYPE } from './enum';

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

type validType = {
  type?: VALID_RETURN_TYPE;
  data?: any;
};

export function validateSelect(qry?: SelectType | string) {
  // debugger;
  let obj: validType = {};
  if (!qry || (isObject(qry) && !(qry as SelectType).from)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR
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
  qry = qry as SelectType;
  if (!qry.where) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: {
        from: qry.from
      }
    };
    return obj;
  }
  if (!isObject(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR
    };
    return obj;
  }
  if (getLength(qry) === 1 && qry!.from) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: qry
    };
    return obj;
  }
  if (!getLength(qry.where!)) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: qry
    };
    return obj;
  }
  obj = {
    type: VALID_RETURN_TYPE.PARAM,
    data: isObject(qry) ? qry : {}
  };
  return obj;
}

export function validateUpdate(qry: UpdateType) {
  let obj: validType = {};
  if (!qry.from || !qry.set || !isObject(qry.set)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: {}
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

/**
 * @param qry
 * @returns
 */
export function validateDelete(qry?: DeleteType | string) {
  let obj: validType = {};
  if (isUnf(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: {}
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

export const noop = () => {};

export function validateWhereFields(value: Array<any> | string | undefined) {
  return isUnf(value)
    ? []
    : isString(value)
    ? [value]
    : isArray(value)
    ? value
    : [];
}
