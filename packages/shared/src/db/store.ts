import { RSS, Table, TableFieldMeta } from '@dswda/types';
import { hasOwn, isObject, isString } from '../utils';
import { assign } from '../assignJoin';

export function normalizeStoreOptions(storeInfo: RSS) {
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
