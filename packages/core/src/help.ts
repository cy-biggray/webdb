import { Middle, PluginObj, StoreMeta } from './constructor';
import {
  isObject,
  isFunction,
  isString,
  getLength,
  isUnf,
  isArray
} from '@webdb/shared';
import { warn } from './warning';
import {
  SelectType,
  validType,
  UpdateType,
  DeleteType,
  InsertType,
  WhereQry,
  WhereQryObj,
  WhereQryValueObj,
  WhereQryAnd,
  FieldMeta
} from './valid.d';
import {
  VALID_RETURN_TYPE,
  WHERE_FIELD_OPRATION,
  FieldStringOperation
} from './enum';

export function validateStore(store: StoreMeta) {
  if (!isObject(store)) return false;
  if (!store?.name) return false;
  if (!isObject(store?.instance)) return false;
  return true;
}

export function validateMiddle(middle: Middle): boolean {
  if (!isObject(middle)) {
    __DEV__ && warn('middle 格式不正确');
    return false;
  }
  if (!middle.name || !isFunction(middle)) {
    __DEV__ && warn('middle name不存在或不是一个函数');
    return false;
  }
  return true;
}

export function validatePlugin(plugin: PluginObj) {
  if (!plugin.name) {
    __DEV__ && warn('plugin name不存在或者为空');
    return false;
  }
  if (!plugin.type || !isFunction(plugin.instance)) {
    __DEV__ && warn('type或者instance不存在');
    return false;
  }
  return true;
}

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

function normalizeWhereObject(qry: WhereQryObj): Array<any> {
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
      add(key, normalizeWhereObject(qry[key] as WhereQryObj));
      pre = 'and';
    } else if (key === 'or') {
      pre = 'or';
      add(key, normalizeWhereObject(qry[key] as WhereQryObj));
    } else {
      add(key, qry[key], 'atom');
      pre = 'and';
    }
  }

  return paramList;
}

function normalizeWhere(qry: WhereQry) {
  // debugger;
  if (isArray(qry)) {
    const arr = (qry as Array<WhereQryObj>).map(
      item => normalizeWhereObject(item)[0]
    );
    return arr;
  }
  if (isObject(qry)) {
    const aaa = normalizeWhereObject(qry as WhereQryObj);
    console.log('lxh--aaa', JSON.parse(JSON.stringify(aaa)));
    return aaa;
  }
  if (isString(qry)) {
    // todo... 解析字符串  eg: where='a=1 and b=2 or c=3'
    return [];
  }
  return [];
}
function normalizeField(
  fields: string | Array<string> | Array<FieldMeta>
): Array<any> {
  if (!(isString(fields) || isArray(fields))) {
    return [];
  }

  const handleStringField = (field: string) => {
    const fields = field.split(',').filter(Boolean);
    if (fields.indexOf('*') > -1) {
      return [{ value: '*', alias: '' }];
    }
    return fields.map(item => ({ value: item, alias: '' }));
  };
  const handleArrayField = (field: Array<any>) => {
    return field
      .map(item => {
        if (isString(item)) {
          return handleStringField(item)[0];
        } else if (isObject(item)) {
          if (item.value) {
            return {
              value: item.value,
              alias: item.alias || ''
            };
          } else {
            return '';
          }
        } else {
          return '';
        }
      })
      .filter(Boolean);
  };
  return isString(fields)
    ? handleStringField(fields as string)
    : isArray(fields) && fields.length
    ? handleArrayField(fields as Array<any>)
    : [];
}

export function normalizeSelect(qry?: SelectType | string): validType {
  let obj: validType = {};
  if (!qry || (isObject(qry) && !(qry as SelectType).from)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: 'qry不存在或者没有from'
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
  if (isObject(qry) && getLength(qry) === 1 && (qry! as SelectType).from) {
    obj = {
      type: VALID_RETURN_TYPE.UNDEF,
      data: qry
    };
    return obj;
  }
  if ((qry as SelectType).where) {
    (qry as SelectType).where = normalizeWhere((qry as SelectType).where!);
  }
  if ((qry as SelectType).fields) {
    // todo... 仅支持普通字段，不支持函数等
    (qry as SelectType).fields = normalizeField((qry as SelectType).fields!);
  }
  return {
    type: VALID_RETURN_TYPE.PARAM,
    data: isObject(qry) ? qry : {}
  };
}

export function normalizeUpdate(qry: UpdateType) {
  let obj: validType = {};
  if (!qry.from || !qry.set || !isObject(qry.set)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数不存在或者缺少from或者缺少set'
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
  if (qry.where) {
    qry.where = normalizeWhere((qry as SelectType).where!);
  }
  return (obj = {
    type: VALID_RETURN_TYPE.PARAM,
    data: qry
  });
}
export function normalizeDelete(qry?: DeleteType | string) {
  let obj: validType = {};
  if (isUnf(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数不正确'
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
  if ((qry as DeleteType).where) {
    (qry as DeleteType).where = normalizeWhere((qry as DeleteType).where!);
  }
  return (obj = {
    type: VALID_RETURN_TYPE.PARAM,
    data: qry
  });
}

export function normalizeInsert(qry: InsertType): validType {
  let obj: validType = {};
  if (!isObject(qry)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数类型不正确'
    };
    return obj;
  }
  if (!qry.into || !qry.values) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数缺少into或者values'
    };
    return obj;
  }
  if (!isArray(qry.values)) {
    obj = {
      type: VALID_RETURN_TYPE.ERR,
      data: '参数类型不正确'
    };
    return obj;
  }
  if (qry.where) {
    qry.where = normalizeWhere(qry.where!);
  }
  obj = {
    type: VALID_RETURN_TYPE.PARAM,
    data: qry
  };
  return obj;
}
