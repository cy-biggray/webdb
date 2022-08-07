import {
  getLength,
  hasOwn,
  isArray,
  isBaseType,
  isObject,
  isString,
  promise
} from '@webdb/shared';
import {
  openStoreCurson,
  IDBCursorDirectionType
} from '../../defination/store';
import { noop } from '../../help';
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
  like: 'like',
  in: 'in',
  between: 'between'
};

// export const BASE_INNER_WHERE_FIELD = ['like', 'in', 'group_by', 'having'];
export const BASE_INNER_WHERE_FIELD = ['group_by', 'having', 'order', 'limit'];
export const INNER_WHERE_FIELD = ['and', 'or'];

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

function optStringToObj(parm: string | number | boolean) {
  if (!parm) return false;
  if (!isString(parm)) {
    return {
      attr: WHERE_FIELD_OPRATION['='],
      value: parm
    };
  }
  const value: string = (parm as string).trim();
  const parmList = value.split(' ').filter(Boolean);
  if (!parmList.length) return false;
  if (parmList.length <= 1) {
    return {
      attr: WHERE_FIELD_OPRATION['='],
      value: parmList[0]
    };
  } else {
    const opt = WHERE_FIELD_OPRATION[String(parmList[0]).toLowerCase()];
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
  // debugger;
  for (const key in qry) {
    const value = qry[key];
    if (isBaseType(value)) {
      const v = optStringToObj(value as string);
      if (v) {
        obj[key] = value;
      }
    } else {
      obj[key] = value;
    }
  }
  return obj;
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
        arr.push(normalizeWhereAttr(qry[key]));
      } else if (isObject(value)) {
        // 需要判断是 name:{arrr:'=',value:"333"}还是值本身就是对象
        if (hasOwn(value, 'attr') && hasOwn(value, 'value')) {
          arr.push({ [key]: value });
        } else {
          arr.push({ [key]: { attr: '=', value } });
        }
      } else if (isString(value)) {
        arr.push({
          [key]: { attr: '=', value: optStringToObj(value as string) }
        });
      } else {
        arr.push({ [key]: { attr: '=', value } });
      }
    }
  } else {
    const cloneQry = Object.assign({}, qry);
    if (cloneQry.and) {
      arr.push(normalizeWhereAttr(cloneQry.and));
      delete cloneQry.and;
    }
    if (cloneQry.or) {
      arr.push(normalizeWhereAttr(cloneQry.or));
      delete cloneQry.or;
    }
    arr.push(normalizeWhereAttr(cloneQry as WhereQryAnd));
  }
  return arr.filter(item => Object.keys(item).length);
}
function normalizeWhere(qry: WhereQry) {
  if (isArray(qry)) {
    const arr = (qry as Array<WhereQryObj>).map(item =>
      normalizeWhereObject(item)
    );
    return arr;
  }
  if (isObject(qry)) {
    return normalizeWhereObject(qry as WhereQryObj);
  }
  if (isString(qry)) {
    // todo... 解析字符串  eg: where='a=1 and b=2 or c=3'
    return [];
  }
  return [];
}

export type WhereOperation = {
  [key: string]: {
    attr: string;
    value: string;
  };
};

export class WhereManager {
  scheduler = noop;
  _qryCtx: any;
  constructor(public qry?: WhereQry, scheduler?: (value?: any) => void) {
    console.log('lxh---constructor:::', qry, scheduler);
  }

  setCtx(qry: any) {
    this._qryCtx = qry;
    return this;
  }

  execute() {
    const whereList = (this._qryCtx.whereList = normalizeWhere(this.qry!));
    console.log(
      'lxh---wherelist::::',
      whereList,
      this._qryCtx,
      this._qryCtx.field
    );
    this.executeWhereListLogic();
  }

  executeWhereListLogic() {
    const { whereList } = this._qryCtx;
    const resultList = [];
    for (let index = 0; index < whereList.length; index++) {
      const where = whereList[index];
      this.processWhereLogic(where);
    }
  }

  processWhereLogic(where: WhereOperation) {
    console.log('lxh---where:::', where, this._qryCtx.field);
    this.openCurson(where);
  }

  openCurson(where: WhereOperation) {
    // let {} = where;
    return promise((res, rej) => {
      const { field } = this._qryCtx;
      console.log('lxh--fieeld', field);
      if (!field.length) {
        openStoreCurson(this._qryCtx.store).then(curson => {
          console.log('lxh---curson', curson);
        });
      } else {
        openStoreCurson(this._qryCtx.store).then(curson => {
          console.log('lxh---curson', curson);
        });
      }
      // if (field.length === 1) {
      // }
    });
  }
}
