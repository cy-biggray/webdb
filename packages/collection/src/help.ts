import {
  FieldType,
  DataBase,
  Table,
  queryOptions,
  UpdateType,
  SelectOption,
  JoinType,
  DeleteType,
  Field
} from '@dswda/types';
import { clone, isArray, isObject, isString, isUnf } from '@dswda/shared';
import { RequestParameterReturnType } from './enum';
import { __internalTableField } from './common/config';

/**
 * @param tables Table
 * @returns
 * 1. 判断表格是否存在，不存在则创建，
 * 2. 判断表结构是否一致，不一致删除老数据，添加新的表结构
 */
export const checkTableExist = (tables: Array<Table> | undefined) => {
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
type queryParamsType<T> = {
  type: RequestParameterReturnType;
  data?: T;
  message?: string;
};

function normalizeFrom(from: queryOptions['from']): Array<Field> | undefined {
  if (!from) return undefined;
  if (isString(from)) return [{ name: from as string, as: '' }];
  if (isArray(from)) {
    return (from as Array<string | Field>)
      .map(f => {
        if (isString(f)) {
          return {
            name: f,
            as: ''
          };
        }
        if (isObject(f) && (f as Field).name) {
          return {
            name: (f as Field).name,
            as: (f as Field).as || ''
          };
        }
        return undefined;
      })
      .filter(Boolean) as Array<Field>;
  }
  return undefined;
}

export function checkSelectOptions(
  enterOption: queryOptions
): SelectOption | undefined {
  if (!enterOption || !isObject(enterOption)) return undefined;
  const option = clone(enterOption);
  if (!enterOption.from) {
    return undefined;
  }
  const tables: Array<Field> | undefined = normalizeFrom(enterOption.from);
  if (!tables) {
    return undefined;
  }
  // const tables = enterOption.from.split(',');
  option._tables = tables.slice(0).map((table: Field) => {
    !option.tMap && (option.tMap = new Map());
    option.tMap.set(table.name, table);
    return table;
  });
  option.from = tables[0].name;
  if (enterOption.join?.length) {
    enterOption.join.forEach(join => {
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

export function checkUpdateOption(updateOption: UpdateType) {
  let obj: queryParamsType<UpdateType>;
  if (!updateOption.from || !updateOption.set || !isObject(updateOption.set)) {
    obj = {
      type: RequestParameterReturnType.ERR,
      message: 'Invalid parameter'
    };
    return obj;
  }
  if (!updateOption.where) {
    obj = {
      type: RequestParameterReturnType.UNDEF,
      data: updateOption
    };
    return obj;
  }
  return {
    type: RequestParameterReturnType.PARAM,
    data: updateOption
  };
}

/**
 * @param deleteOption
 * @returns
 */
export function checkDeleteOption(
  deleteOption?: DeleteType | string
): queryParamsType<DeleteType | string> {
  let option: queryParamsType<DeleteType | string>;
  if (isUnf(deleteOption)) {
    option = {
      type: RequestParameterReturnType.ERR,
      message: 'The parameter cannot be undefined'
    };
    return option;
  }
  if (isString(deleteOption)) {
    option = {
      type: RequestParameterReturnType.UNDEF,
      data: {
        from: deleteOption as string
      }
    };
    return option;
  }
  if (!isObject(deleteOption!)) {
    option = {
      type: RequestParameterReturnType.UNDEF,
      data: 'The parameter must be an object'
    };
    return option;
  }
  if ((deleteOption as DeleteType)?.where) {
    option = {
      type: RequestParameterReturnType.PARAM,
      data: deleteOption
    };
    return option;
  }
  return {
    type: RequestParameterReturnType.UNDEF,
    data: deleteOption
  };
}
