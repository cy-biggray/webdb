import { getLength, isArray, isObject, isString } from '@webdb/shared';
import { validWhereFields } from '../../help';
import { _ctxQry } from '..';

export enum OrderType {
  DESC = 0,
  ASC = 1
}

// where field匹配操作符
export const WHERE_FIELD_OPRATION = {
  '>': '>',
  '>=': '>=',
  '<': '<=',
  '=': '=',
  LIKE: 'like',
  IN: 'in',
  BETWEEN: 'between'
};

export type WhereQryValueObj = {
  attr: string;
  value: unknown;
  type?: 'and' | 'or'; // 预留字段
  in?: Array<any> | object; // 预留字段   eg: where a = 1 and b in (select * from table)
};
export type WhereQryAnd = {
  [key: string]: string | WhereQryValueObj;
};
export type WhereQryOr = { [key: string]: string | WhereQryValueObj };
export type WhereQryIn = Array<unknown> | any;
export type WhereQryLimit = string | Array<number>;
export type WhereQryObj = {
  and?: WhereQryAnd;
  or?: WhereQryAnd;
  in?: WhereQryIn;
  // order?: OrderType;
  // groupBy?: string;
  // having?: object;
  // limit?: WhereQryLimit;
};
export type WhereQryArray = Array<WhereQryObj>;
export type WhereQry = WhereQryObj | WhereQryArray | string;

function optStringToObj(parm: string) {
  const value = parm.trim();
  if (!value) return false;
  const parmList = parm.split(' ').filter(Boolean);
  if (!parmList.length) return false;
  if (parmList.length <= 1) {
    return {
      attr: WHERE_FIELD_OPRATION['='],
      value: parmList[0]
    };
  } else {
    const opt = WHERE_FIELD_OPRATION[parmList[0]];
    return !opt
      ? false
      : {
          attr: opt,
          value: opt[1]
        };
  }
}

function normalizeWhereAttr(qry: WhereQryAnd) {
  const obj = {};
  if (!isObject(qry)) {
    return obj;
  }
  for (const key in qry) {
    const value = qry[key];
    if (isString(value)) {
      const v = optStringToObj(value as string);
      if (v) {
        obj[key] = value;
      }
    } else {
      obj[key] = value;
    }
  }
}
function normalizeWhereParamObject(qry: WhereQryObj): Array<any> {
  const arr: Array<any> = [];
  if (!getLength(qry)) return [];
  if (getLength(qry) === 1) {
    for (const key in qry) {
      console.log('lxh---4444', arr, qry, key);
      // todo.... 没有考虑到单个参数，，，，，
      arr.push(qry[key]);
    }
  } else {
    if (qry.and) {
      arr.push(normalizeWhereAttr(qry.and));
    }
    if (qry.or) {
      arr.push(normalizeWhereAttr(qry.or));
    }
  }
  return arr.filter(item => Object.keys(item).length);
}
function normalizeWhere(qry: WhereQry) {
  if (isArray(qry)) {
    return (qry as Array<WhereQryObj>).map(
      item => normalizeWhereParamObject(item)[0]
    );
  }
  if (isObject(qry)) {
    return normalizeWhereParamObject(qry as WhereQryObj);
  }
  if (isString(qry)) {
    // todo... 解析字符串  eg: where='a=1 and b=2 or c=3'
    console.log('lxh---todo...');
    return [];
  }
  return [];
}

function executeWhereLogic(qry: any, scheduler?: () => void) {
  // todo... 执行
  console.log('lxh---executeWhereLogic:::', qry, scheduler);
}

export function createWhereManager(
  qry: WhereQry,
  scheduler?: (value?: any) => void
) {
  // const fields = validWhereFields(value);
  const whereList = normalizeWhere(qry);
  console.log('lxh---wherlist', whereList, qry);
  const result = [];
  for (let index = 0; index < whereList.length; index++) {
    const data = executeWhereLogic(whereList[index], scheduler);
    console.log('lxh---data', data);
  }
}
