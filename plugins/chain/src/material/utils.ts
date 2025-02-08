import { assign, hasOwn, isArray, isObject, isString } from '@dswda/shared';
import {
  RSA,
  Table,
  TableFieldMeta,
  WhereField,
  WhereUple
} from '@dswda/types';

// export function normalizeConditionOptions(arg1: any, arg2: any, arg3: any) {}
export function normalizeConditionOptions(...args: Array<any>) {
  if (arguments.length === 1) {
    return normalizeConditionOptionsForOne(args[0]);
  }
  if (arguments.length === 2) {
    return normalizeConditionOptionsForTwo(args[0], args[1]);
  }
  if (arguments.length === 3) {
    return normalizeConditionOptionsForThree(args[0], args[1], args[2]);
  }
  return undefined;
}

function normalizeConditionOptionsForOne(arg: any) {
  if (!isObject(arg)) {
    return undefined;
  }
  const result = {};
  for (const key in arg) {
    const meta: WhereUple = {
      [key]: {
        attr: WhereField.EQUAL,
        value: undefined
      }
    };
    if (!hasOwn(arg, key)) {
      continue;
    }
    const value = arg[key];
    if (isString(value)) {
      meta[key].attr = '=';
      meta[key].value = value;
      assign(result, meta);
      continue;
    }
    if (isArray(value)) {
      meta[key].attr = value[0];
      meta[key].value = value[1];
      assign(result, meta);
      continue;
    }
  }
  return result;
}

export function normalizeConditionOptionsForTwo(arg1: any, arg2: any) {
  if (!isString(arg1)) {
    return undefined;
  }
  const result = {};
  const meta: WhereUple = {
    [arg1]: {
      attr: WhereField.EQUAL,
      value: undefined
    }
  };
  if (isArray(arg2)) {
    meta[arg1].value = arg2[0];
    meta[arg1].attr = arg2[1];
    assign(result, meta);
    return result;
  }
  meta[arg1].value = arg2;
  assign(result, meta);
  return result;
}

export function normalizeConditionOptionsForThree(
  arg1: any,
  arg2: any,
  arg3: any
) {
  if (!isString(arg1)) {
    return undefined;
  }
  const result: WhereUple = {
    [arg1]: {
      attr: arg2,
      value: arg3
    }
  };
  return result;
}

export function normalizeStoreOptions(storeInfo: RSA) {
  if (!isObject(storeInfo)) {
    return undefined;
  }

  const tables: Array<Table> = [];
  for (const tableName in storeInfo) {
    const tableMeta: Table = {
      name: tableName,
      auto: false,
      primaryKey: undefined
    };
    if (!hasOwn(storeInfo, tableName)) {
      continue;
    }
    const tableDefine = storeInfo[tableName];
    const tableDefineOptions = normalizeStoreTableDefineOptions(
      tableMeta,
      tableDefine
    );
    if (tableDefineOptions) {
      tables.push(tableDefineOptions);
    }
  }
  return tables;
}

function normalizeStoreTableDefineOptions(tableMeta: Table, options: any) {
  if (isString(options)) {
    return normalizeStoreTableDefineOptionsOfString(tableMeta, options);
  }
  if (isObject(options)) {
    return assign(tableMeta, options);
  }
  return undefined;
}

function normalizeStoreTableDefineOptionsOfString(
  tableMeta: Table,
  options: string
) {
  const fieldsOptions = options.split(',');
  for (let index = 0; index < fieldsOptions.length; index++) {
    const fieldStr = fieldsOptions[index];
    const field: TableFieldMeta = {
      name: fieldStr
    };
    if (isAutoPrimary(fieldStr)) {
      field.name = fieldStr.slice(2);
      tableMeta.auto = true;
      tableMeta.primaryKey = field.name;
    }
    addField(field);
  }

  return tableMeta;

  function addField(field: TableFieldMeta) {
    if (!tableMeta.fields) {
      tableMeta.fields = [];
    }
    tableMeta.fields.push(field);
  }
}

// 是否是自动递增的主键
function isAutoPrimary(fieldStr: string) {
  return fieldStr.startsWith('++');
}

export function normalizeTableOptions(tableName: string, define?: string) {
  const table: Table = {
    name: tableName
  };
  if (!define) {
    return table;
  }
  const storeOptions = normalizeStoreOptions({ [tableName]: define });
  if (!storeOptions || !storeOptions.length) {
    return table;
  }
  return assign(table, storeOptions[0]);
}
