import {
  getLength,
  hasOwn,
  isArray,
  isBaseType,
  isObject,
  isString,
  promise,
  extend,
  isFunction
} from '@webdb/shared';
import {
  IDBCursorDirection,
  IDBCursorDirectionType,
  openCurson,
  openIndex
} from '../../defination/store';
import { getObjectFirst } from './help';
import { WHERE_FIELD_OPRATION, FieldStringOperation } from './enum';
import { createRange } from '../../defination/range';
import { processSelectAll } from '../select';

export const BASE_INNER_WHERE_FIELD = ['group_by', 'having', 'order', 'limit'];
export const INNER_WHERE_FIELD = ['and', 'or'];

export type WhereQryValueObj = {
  attr: string;
  value: unknown;
  type?: 'and' | 'or'; // 预留字段
  in?: Array<any> | object; // 预留字段   eg: where a = 1 and b in (select * from table)
};

type FieldMeta = {
  alias?: string;
  value?: string;
};
export type WhereQryAnd = {
  [key: string]: string | WhereQryValueObj;
};

export type WhereQryOr = { [key: string]: string | WhereQryValueObj };
export type WhereQryIn = Array<unknown> | any;
export type WhereQryLimit = string | Array<number>;
export type WhereQryObj = {
  [key: string]: WhereQryObj | string | WhereQryValueObj;
  // and?: WhereQryAnd;
  // or?: WhereQryAnd;
  // in?: WhereQryIn;
};
export type WhereQryArray = Array<WhereQryObj>;
export type WhereQry = WhereQryObj | WhereQryArray | string;

function optStringToObj(parm: string | number | boolean | WhereQryValueObj) {
  if (!parm) return false;
  if ((parm as WhereQryValueObj).attr && (parm as WhereQryValueObj).value)
    return parm;
  if (!isString(parm)) {
    return {
      attr: WHERE_FIELD_OPRATION.EQUAL,
      value: parm
    };
  }
  const value: string = (parm as string).trim();
  const parmList = value.split(' ').filter(Boolean);
  if (!parmList.length) return false;
  if (parmList.length <= 1) {
    return {
      attr: WHERE_FIELD_OPRATION.EQUAL,
      value: parmList[0]
    };
  } else {
    const opt =
      WHERE_FIELD_OPRATION[FieldStringOperation[parmList[0].toUpperCase()]];
    return !opt
      ? false
      : {
          attr: opt,
          value: String(parmList[1])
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
    if (isBaseType(value)) {
      const v = optStringToObj(value as string);
      if (v) {
        obj[key] = v;
      }
    } else {
      obj[key] = value;
    }
  }
  return obj;
}

function normalizeWhereObject1(qry: WhereQryObj): Array<any> {
  // debugger;
  const arr: Array<any> = [];
  if (!isObject(qry) || !getLength(qry)) return arr;
  let paramList: Array<WhereQryAnd> = [];
  let pre = 'and';
  const add = function (k: string, v: any, type?: string) {
    if (!paramList.length) {
      if (type === 'atom') {
        paramList.push({ [k]: optStringToObj(v) as WhereQryValueObj });
      } else {
        paramList = paramList.concat(v);
      }
    } else {
      if (pre === 'or') {
        if (type === 'atom') {
          paramList.push({ [k]: optStringToObj(v) as WhereQryValueObj });
        } else {
          paramList = paramList.concat(v);
        }
      } else {
        const last = paramList.pop();
        if (type === 'atom') {
          last![k] = optStringToObj(v) as WhereQryValueObj;
          paramList.push(last as WhereQryAnd);
        } else {
          Object.assign(last as object, v[0]);
          paramList.push(last as WhereQryAnd);
        }
      }
    }
  };
  for (const key in qry) {
    if (key === 'and') {
      add(key, normalizeWhereObject1(qry[key] as WhereQryObj));
      pre = 'and';
    } else if (key === 'or') {
      pre = 'or';
      add(key, normalizeWhereObject1(qry[key] as WhereQryObj));
    } else {
      add(key, qry[key], 'atom');
      pre = 'and';
    }
  }

  return paramList;
}
function normalizeWhereObject(qry: WhereQryObj): Array<any> {
  const arr: Array<any> = [];
  if (!getLength(qry)) return arr;
  if (getLength(qry) === 1) {
    for (const key in qry) {
      const value = qry[key];
      if (!value) continue;
      if (BASE_INNER_WHERE_FIELD.indexOf(key) > -1) continue;
      if (INNER_WHERE_FIELD.indexOf(key) > -1) {
        arr.push(normalizeWhereAttr(qry[key] as WhereQryAnd));
      } else if (isObject(value)) {
        // 需要判断是 name:{arrr:'=',value:"333"}还是值本身就是对象
        if (
          hasOwn(value as WhereQryValueObj, 'attr') &&
          hasOwn(value as WhereQryValueObj, 'value')
        ) {
          arr.push({ [key]: value });
        } else {
          arr.push({ [key]: { attr: '=', value } });
        }
      } else if (isString(value)) {
        arr.push({
          [key]: {
            attr: '=',
            value: optStringToObj(value as string)
          }
        });
      } else {
        arr.push({ [key]: { attr: '=', value } });
      }
    }
  } else {
    const cloneQry = Object.assign({}, qry);
    if (cloneQry.and) {
      arr.push(normalizeWhereAttr(cloneQry.and as WhereQryAnd));
      delete cloneQry.and;
    }
    if (cloneQry.or) {
      arr.push(normalizeWhereAttr(cloneQry.or as WhereQryAnd));
      delete cloneQry.or;
    }
    arr.push(normalizeWhereAttr(cloneQry as WhereQryAnd));
  }
  return arr.filter(item => Object.keys(item).length);
}

function normalizeWhere(qry: WhereQry) {
  // debugger;
  if (isArray(qry)) {
    const arr = (qry as Array<WhereQryObj>).map(
      item => normalizeWhereObject1(item)[0]
    );
    return arr;
  }
  if (isObject(qry)) {
    const aaa = normalizeWhereObject1(qry as WhereQryObj);
    console.log('lxh---aaaa', JSON.parse(JSON.stringify(aaa)));
    return aaa;
    // console.log('lxh---normalizeWhereObject1111:::', aaa);
    // return normalizeWhereObject(qry as WhereQryObj);
  }
  if (isString(qry)) {
    // todo... 解析字符串  eg: where='a=1 and b=2 or c=3'
    return [];
  }
  return [];
}

export type WhereMeta = {
  attr: unknown;
  value: any;
};

export type WhereOperation = {
  [key: string]: WhereMeta;
};

export class WhereManager {
  scheduler = (cursor: any) => cursor;
  _qryCtx: any;

  constructor(
    public qry?: WhereQry,
    scheduler?: <T>(this: T, value?: any) => void
  ) {
    scheduler &&
      isFunction(scheduler) &&
      (this.scheduler = scheduler.bind(this));
  }

  setCtx(qry: any) {
    this._qryCtx = qry || {};
    return this;
  }

  execute() {
    const whereList = (this._qryCtx.whereList = normalizeWhere(this.qry!));
    return this.executeWhereListLogic(whereList);
  }

  executeWhereListLogic(whereList: Array<WhereOperation>) {
    if (!whereList.length) {
      return this.processWhereLogic({});
    } else {
      const promiseList: Array<Promise<void>> = [];
      for (let index = 0; index < whereList.length; index++) {
        const where = whereList[index];
        promiseList.push(this.processWhereLogic(where));
      }
      return Promise.allSettled(promiseList);
    }
  }

  processWhereLogic(
    where: WhereOperation,
    direction: IDBCursorDirection = IDBCursorDirectionType.NEXT
  ) {
    return promise((res, rej) => {
      let range = null;
      // todo...没有校验字段是否是store的name。判定是在入参时校验还是当前校验??
      const firstRow = getObjectFirst(where, true);
      const validateCursonData = (value: any, cursor: any) => {
        if (!value) return false;
        const status = this.validateCursonData(value, where, cursor);
        status && this.scheduler(cursor);
        return status;
      };
      if (firstRow.k) {
        range = createRange(firstRow.v as WhereMeta);
        if (!range) {
          // 如果fist的attr为特殊操作符，则无法创建range，那么就要再加进来,在validateCursonData中继续判断
          where = extend(where, { [String(firstRow.k)]: firstRow.v });
        }
        openCurson
          .call(
            openIndex(this._qryCtx.store, firstRow.k as string),
            validateCursonData,
            range,
            direction
          )
          .then(this.handleCursorResult.bind(this))
          .then(res)
          .catch(rej);
      } else {
        // 没有where,全部查询
        // processSelectAll(this._qryCtx.store).then(res).catch(rej);
        openCurson
          .call(this._qryCtx.store, validateCursonData)
          .then(this.handleCursorResult.bind(this))
          .then(res)
          .catch(rej);
      }
    });
  }

  /**
   * 处理游标结果集
   * 1. select的field 暂时在这儿处理
   * 2. 一些工具函数，比如: select count(age)
   * 3. 后期持续对外放的一些方法; eg: toArray(),等等...
   * 4. limit 暂时放这儿处理
   *  ...
   * @param cursorData
   * @returns
   */
  handleCursorResult(cursorData: Array<object>) {
    console.log('lxh---result:::', cursorData, this._qryCtx);
    let result = cursorData;
    // const { field, limit, group_by, having } = this._qryCtx;
    const { fields } = this._qryCtx;
    // if (group_by) {
    //   // todo... group_by....
    // }
    if (fields) {
      result = this.handleSelectField(fields, result);
    }
    return result;
  }

  handleWhereOrder(order: string, result: Array<any>) {}

  handleSelectLimit(limit: number | Array<number>, result: Array<any>) {
    console.log('lxh---handleSelectLimit', limit, result);
  }

  handleSelectField(
    fields: string | Array<string> | Array<FieldMeta>,
    result: Array<any>
  ): Array<any> {
    if (!(isString(fields) || isArray(fields))) {
      return [];
    }
    const add = function (item: object, fieldMeta: string) {
      const obj = {};
      if (!item[fieldMeta as string]) {
        return undefined;
      } else {
        obj[fieldMeta as string] = item[fieldMeta as string];
      }
      return obj;
    };
    const arrayFieldMapHandle = (item: object) => {
      // debugger;
      const obj = {};
      for (let index = 0; index < (fields as Array<string>).length; index++) {
        const fieldMeta = fields[index];
        if (isString(fieldMeta)) {
          if (fieldMeta === '*') return item;
          add(item, fieldMeta as string);
        } else if (isObject(fieldMeta) && (fieldMeta as FieldMeta).value) {
          // 带别名的  eg: {alias:'a的别名',value:'a'}
          if ((fieldMeta as FieldMeta).value === '*') return item;
          add(item, (fieldMeta as FieldMeta).value!);
        }
      }
      return obj;
    };
    return (result = isString(fields)
      ? result
          .map(item =>
            item[fields as string]
              ? { [fields as string]: item[fields as string] }
              : undefined
          )
          .filter(Boolean)
      : isArray(fields) && (fields as Array<string>).length
      ? result.map(arrayFieldMapHandle).filter(Boolean)
      : result);
  }

  /**
   * 验证打开游标内的数据，
   * 1. 验证上层传递过来的scheduler
   * 2. 验证and的where条件
   * @param value
   */
  private validateCursonData(
    value: unknown,
    where: WhereOperation,
    curson: any
  ) {
    let status = true;
    // debugger;

    if (!isObject(where) || !getLength(where)) return status;
    for (const key in where) {
      status = this.validateWhereMeta(key, where[key], value);
      if (!status) return status;
    }
    return status;
  }

  private validateWhereMeta(
    key: string,
    meta: WhereMeta,
    cursorMetaData: unknown
  ): boolean {
    if (!isObject(cursorMetaData) || !(cursorMetaData as object)[key]) {
      return false;
    }
    const cursorData = (cursorMetaData as object)[key];
    const { attr, value } = meta;
    switch (attr) {
      case WHERE_FIELD_OPRATION.GREATER_THAN: // >
        return value > cursorData;
      case WHERE_FIELD_OPRATION.GREATER_THAN_EQUAL_TO: // >=
        return value >= cursorData;
      case WHERE_FIELD_OPRATION.LESS_THAN: // <
        return value < cursorData;
      case WHERE_FIELD_OPRATION.LESS_THAN_EQUAL_TO: // <=
        return value <= cursorData;
      case WHERE_FIELD_OPRATION.EQUAL: // =
        return value === cursorData;
      case WHERE_FIELD_OPRATION.BETWEEN: // between
        break;
      case WHERE_FIELD_OPRATION.NOT_EQUAL_TO: // !=
        return value !== cursorData;
      case WHERE_FIELD_OPRATION.LIKE: // like
        return this.processCursorDataLike(value, cursorData);
      case WHERE_FIELD_OPRATION.IN: // in
        return this.processCursorDataIn(value, cursorData);
      default:
        return false;
    }
    return false;
  }

  private processCursorDataLike(value: any, cursorData: any) {
    return String(cursorData).indexOf(String(value)) > -1;
  }

  private processCursorDataIn(value: any, cursorData: any) {
    if (!isArray(cursorData)) return false;
    return !!(cursorData as Array<any>).filter(item => item === value).length;
  }
}
