import { DatabasePlugin } from './constructor';
import {
  isObject,
  isFunction,
  isString,
  isArray,
  hasOwn,
  isUnf,
  warnHandle,
  normalizeStoreOptions
} from '@dswda/shared';
import {
  isOrderType,
  isGroupByType,
  isHavingType,
  isUpdateSetMetaType,
  isInsertValueType
} from '@dswda/collection';
import {
  OrderType,
  Order,
  UpdateType,
  WhereUpleValue,
  QueryOptions,
  WhereUple,
  Where,
  Limit,
  DeleteType,
  Join,
  SetMeta,
  Having,
  InsertType,
  Field,
  GroupBy,
  AbstractDB,
  JoinType,
  ReturnType,
  ReturnResult,
  DataBase,
  DataBaseInfo,
  Table,
  TableDefine
} from '@dswda/types';
import type { DatabaseEntryArgs } from './common';
import { isJoinType, isWhereFieldType } from './common/enum';
type ReturnErrorResult<T> = ReturnResult<T> & {
  type: ReturnType.ERROR;
};
type ReturnNormalResult<T> = ReturnResult<T> & {
  type: ReturnType.PARAM | ReturnType.NONE;
};
type NormalizedWhereMeta = WhereUple;
type NormalizedJoinList = Array<Join>;
type NormalizedFieldList = Array<Field>;

function isWhereUpleValue(value: unknown): value is WhereUpleValue {
  if (!isObject(value)) return false;
  if (!hasOwn(value, 'attr') || !hasOwn(value, 'value')) return false;
  if (!isString(value.attr)) return false;
  return isWhereFieldType(value.attr);
}

function isTableOption(value: unknown): value is Table {
  if (!isObject(value)) return false;
  return hasOwn(value, 'name') && isString(value.name) && !!value.name;
}

export function checkStore(store: unknown): store is AbstractDB {
  if (!isObject(store)) return false;
  if (!store?.name) return false;
  return store instanceof AbstractDB;
}

export function checkPlugin(plugin: unknown): plugin is DatabasePlugin {
  if (!isObject(plugin) || !plugin.name) {
    warnHandle('plugin name does not exist or is empty');
    return false;
  }
  if (
    !plugin.type ||
    !hasOwn(plugin, 'instance') ||
    !isFunction(plugin.instance)
  ) {
    warnHandle('The type or instance does not exist');
    return false;
  }
  return true;
}

export function normalizeOptionWhereMeta(
  whereMeta: unknown
): WhereUple | undefined {
  if (!whereMeta || !isObject(whereMeta)) return undefined;
  const normalizedWhereMeta: NormalizedWhereMeta = {};
  for (const key in whereMeta) {
    const metaValue = whereMeta[key];
    if (!isWhereUpleValue(metaValue)) continue;

    // 0、false、'' 都可能是合法 where 值，只有 undefined 才视为缺失。
    if (isUnf(metaValue.value)) continue;
    normalizedWhereMeta[key] = {
      attr: metaValue.attr,
      value: metaValue.value
    };
  }
  return normalizedWhereMeta;
}

export function normalizeOptionWhere(wheres: unknown): Where {
  if (!wheres || !isArray(wheres)) return [];
  const whereList: Where = [];
  for (let index = 0; index < wheres.length; index++) {
    const where = wheres[index];
    const result = normalizeOptionWhereMeta(where);
    // 修复：应该 push 规范化后的 result，而不是原始的 where
    result && whereList.push(result);
  }
  return whereList;
}

export function normalizeOptionLimit(limit: unknown): Limit | undefined {
  if (!limit || !isString(limit)) return undefined;
  if (!/^\s*(\d+)\s*(,\s*\d+)?\s*$/.test(limit)) return undefined;
  return limit;
}

export function normalizeOptionOrder(order: unknown): Order | undefined {
  if (isString(order)) {
    return {
      field: order,
      sequence: OrderType.ASC
    };
  }
  if (!isObject(order)) return undefined;
  const field = hasOwn(order, 'field') ? order.field : undefined;
  const sequence = hasOwn(order, 'sequence') ? order.sequence : undefined;
  if (!field || !isString(field)) return undefined;
  const o: Order = {
    field,
    sequence: OrderType.ASC
  };
  // 修复：只有当 sequence 有效时才赋值，否则保持默认 ASC
  if (isString(sequence) && isOrderType(sequence)) {
    o.sequence = sequence;
  }
  return o;
}

export function normalizeOptionGroupBy(groupBy: unknown): GroupBy | undefined {
  if (!groupBy || !isString(groupBy) || !isGroupByType(groupBy))
    return undefined;
  return groupBy;
}

export function normalizeOptionHaving(having: unknown): Having | undefined {
  if (!having || !isHavingType(having)) {
    return undefined;
  }
  return having;
}

export function normalizeOptionJoinMeta(join: unknown): Join | undefined {
  if (!join || !isObject(join)) return undefined;
  if (!hasOwn(join, 'name') || !isString(join.name) || !join.name) {
    return undefined;
  }
  const normalizedJoin: Join = {
    name: join.name,
    as: hasOwn(join, 'as') && isString(join.as) ? join.as : undefined,
    type: JoinType.INNER_JOIN
  };
  const type = hasOwn(join, 'type') ? join.type : undefined;
  if (!type) {
    normalizedJoin.type = JoinType.INNER_JOIN;
  } else if (!isString(type) || !isJoinType(type)) {
    return undefined;
  } else {
    normalizedJoin.type = type;
  }

  const normalizedWhere = normalizeOptionWhere(
    hasOwn(join, 'on') ? join.on : []
  );
  if (normalizedWhere.length) {
    normalizedJoin.on = normalizedWhere;
  }
  return normalizedJoin;
}

export function normalizeOptionJoin(join: unknown): Array<Join> | undefined {
  if (!join || !isArray(join)) return undefined;
  const joinList: NormalizedJoinList = [];
  for (let index = 0; index < join.length; index++) {
    const joinMeta = join[index];
    const result = normalizeOptionJoinMeta(joinMeta);
    result && joinList.push(result);
  }
  return joinList;
}

export function normalizeOptionField(field: unknown): Field | undefined {
  if (!field) return undefined;
  if (isString(field)) return { name: field, as: '' };
  if (!isObject(field)) return undefined;
  if (!hasOwn(field, 'name') || !isString(field.name) || !field.name) {
    return undefined;
  }
  return {
    name: field.name,
    as: hasOwn(field, 'as') && isString(field.as) ? field.as : undefined
  };
}
export function normalizeOptionFields(fields: unknown): Array<Field> {
  if (!fields || !isArray(fields) || !fields.length) return [];
  const fieldList: NormalizedFieldList = [];
  let all = false;
  for (let index = 0; index < fields.length; index++) {
    const field = fields[index];
    const checkField = normalizeOptionField(field);
    if (!checkField) continue;
    if (checkField.name === '*') {
      all = true;
      break;
    }
    fieldList.push(checkField);
  }
  if (all) return [{ name: '*', as: '' }];
  return fieldList;
}

export function returnAbnormalParameters<T>(
  option: ReturnResult<T>
): option is ReturnErrorResult<T> {
  return option.type === ReturnType.ERROR;
}
export function returnNormalParameters<T>(
  option: ReturnResult<T>
): option is ReturnNormalResult<T> {
  return option.type === ReturnType.PARAM || option.type === ReturnType.NONE;
}

export function normalizeSelectOptions(
  options: unknown
): ReturnResult<QueryOptions> {
  const returnOption: ReturnResult<QueryOptions> = {
    type: ReturnType.PARAM
  };
  if (!options) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'pararmeter cannot be empty!';
    return returnOption;
  }
  if (isString(options)) {
    returnOption.type = ReturnType.NONE;
    returnOption.data = {
      from: options
    };
    return returnOption;
  }
  if (!isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  const from = hasOwn(options, 'from') ? options.from : undefined;
  if (!isString(from) || !from) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  const normalizedOptions: QueryOptions = {
    from
  };
  if (hasOwn(options, 'as') && isString(options.as)) {
    normalizedOptions.as = options.as;
  }
  if (hasOwn(options, 'fields')) {
    normalizedOptions.fields = normalizeOptionFields(options.fields);
  }
  if (hasOwn(options, 'join')) {
    normalizedOptions.join = normalizeOptionJoin(options.join);
  }
  if (hasOwn(options, 'where')) {
    normalizedOptions.where = normalizeOptionWhere(options.where);
  }
  if (hasOwn(options, 'having')) {
    normalizedOptions.having = normalizeOptionHaving(options.having);
  }
  if (hasOwn(options, 'groupBy')) {
    normalizedOptions.groupBy = normalizeOptionGroupBy(options.groupBy);
  }
  if (hasOwn(options, 'order')) {
    normalizedOptions.order = normalizeOptionOrder(options.order);
  }
  if (hasOwn(options, 'limit')) {
    normalizedOptions.limit = normalizeOptionLimit(options.limit);
  }
  returnOption.data = normalizedOptions;
  return returnOption;
}

export function normalizeUpdateSet(updateSet: unknown): SetMeta | undefined {
  if (!updateSet || !isObject(updateSet) || !isUpdateSetMetaType(updateSet)) {
    return undefined;
  }
  return updateSet;
}

export function normalizeUpdateOptions(
  options: unknown
): ReturnResult<UpdateType> {
  const returnOption: ReturnResult<UpdateType> = {
    type: ReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }

  const from = hasOwn(options, 'from') ? options.from : undefined;
  if (!isString(from) || !from) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'cannot find from source!';
    return returnOption;
  }
  const checkSet = normalizeUpdateSet(
    hasOwn(options, 'set') ? options.set : undefined
  );
  if (!checkSet) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Parameter set incorrect!';
    return returnOption;
  }
  const normalizedOptions: UpdateType = {
    from,
    set: checkSet
  };
  if (hasOwn(options, 'where')) {
    normalizedOptions.where = normalizeOptionWhere(options.where);
  }
  returnOption.data = normalizedOptions;
  return returnOption;
}

export function normalizeDeleteOptions(
  options: unknown
): ReturnResult<DeleteType> {
  const returnOption: ReturnResult<DeleteType> = {
    type: ReturnType.PARAM
  };
  if (!options) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  if (isString(options)) {
    returnOption.type = ReturnType.NONE;
    returnOption.data = {
      from: options
    };
    return returnOption;
  }
  if (!isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  const from = hasOwn(options, 'from') ? options.from : undefined;
  if (!isString(from) || !from) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'cannot find from source!';
    return returnOption;
  }
  returnOption.data = {
    from
  };
  if (hasOwn(options, 'where')) {
    returnOption.data.where = normalizeOptionWhere(options.where);
  }
  return returnOption;
}

export function normalizeInsertOptions(
  options: unknown
): ReturnResult<InsertType> {
  const returnOption: ReturnResult<InsertType> = {
    type: ReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  const into = hasOwn(options, 'into') ? options.into : undefined;
  const values = hasOwn(options, 'values') ? options.values : undefined;
  if (!isString(into) || !into) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters into!';
    return returnOption;
  }
  if (!values || !isArray(values) || !values.length) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters values!';
    return returnOption;
  }
  const valueList: NonNullable<InsertType['values']> = [];
  for (let index = 0; index < values.length; index++) {
    const insertValue = values[index];
    if (!isObject(insertValue) || !isInsertValueType(insertValue)) continue;
    valueList.push(insertValue);
  }
  if (!valueList.length) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters values!';
    return returnOption;
  }
  returnOption.data = { into, values: valueList };
  return returnOption;
}

export function normalizeDatabaseOptions(args: DatabaseEntryArgs) {
  if (args.length === 1) {
    const firstP = args[0];
    if (isString(firstP)) {
      return normalizeDatabaseOptionsForInfo(firstP, {});
    }
    return normalizeDatabaseOptionsForOne(firstP);
  }
  if (args.length === 2) {
    return normalizeDatabaseOptionsForInfo(args[0], args[1]);
  }
  if (args.length === 3) {
    return normalizeDatabaseOptionsForInfo(
      args[0],
      args[1],
      typeof args[2] === 'number' ? args[2] : undefined
    );
  }
  return undefined;
}

function normalizeDatabaseOptionsForOne(
  options: DataBaseInfo
): DataBase | undefined {
  const dname = hasOwn(options, 'dname') ? options.dname : undefined;
  if (!isString(dname) || !dname) {
    return undefined;
  }
  const normalizedOptions: DataBase = {
    dname
  };
  if (hasOwn(options, 'version') && typeof options.version === 'number') {
    normalizedOptions.version = options.version;
  }
  if (!hasOwn(options, 'tables') || !options.tables) {
    return normalizedOptions;
  }
  const tables = options.tables;
  if (isArray(tables)) {
    const normalizedTables = tables.filter(isTableOption);
    if (normalizedTables.length !== tables.length) {
      return undefined;
    }
    normalizedOptions.tables = normalizedTables.slice();
    return normalizedOptions;
  }
  if (!isObject(tables)) {
    return undefined;
  }
  const tableOptinos = normalizeStoreOptions(tables);
  if (!tableOptinos) {
    return undefined;
  }
  normalizedOptions.tables = tableOptinos;
  return normalizedOptions;
}

function normalizeDatabaseOptionsForInfo(
  db: string,
  fieldInfo?: TableDefine,
  version?: number
): DataBase | undefined {
  if (!db) {
    return undefined;
  }
  const options: DataBase = {
    dname: db
  };
  if (typeof version === 'number') {
    options.version = version;
  }
  if (!fieldInfo) {
    return options;
  }
  const storeOptions = normalizeStoreOptions(fieldInfo);
  if (!storeOptions) {
    return undefined;
  }
  options.tables = storeOptions;
  return options;
}
