import { DatabasePlugin } from './constructor';
import {
  isObject,
  isFunction,
  isString,
  isArray,
  hasOwn,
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
  TableDefine
} from '@dswda/types';
import { isJoinType, isWhereFieldType } from './common/enum';
export function checkStore(store: AbstractDB) {
  if (!isObject(store)) return false;
  if (!store?.name) return false;
  return store instanceof AbstractDB;
}

export function checkPlugin(plugin: DatabasePlugin) {
  if (!plugin.name) {
    warnHandle('plugin name does not exist or is empty');
    return false;
  }
  if (!plugin.type || !isFunction(plugin.instance)) {
    warnHandle('The type or instance does not exist');
    return false;
  }
  return true;
}

export function normalizeOptionWhereMeta(
  whereMeta: WhereUple
): WhereUple | undefined {
  if (!whereMeta || !isObject(whereMeta)) return undefined;
  const whereMetaObj: WhereUple = {};
  function checkMetaValue(
    metaValue: WhereUpleValue
  ): WhereUpleValue | undefined {
    const attr = metaValue.attr;
    const value = metaValue.value;
    if (!attr || !value) return undefined;
    if (!isWhereFieldType(attr)) return undefined;
    return { attr, value };
  }
  for (const key in whereMeta) {
    const metaValue = whereMeta[key];
    if (!isObject(metaValue)) continue;
    const result = checkMetaValue(metaValue);
    if (!result) continue;
    whereMetaObj[key] = result;
  }
  return whereMetaObj;
}

export function normalizeOptionWhere(wheres: Where | undefined) {
  if (!wheres || !isArray(wheres)) return [];
  const whereList = [];
  for (let index = 0; index < wheres.length; index++) {
    const where = wheres[index];
    const result = normalizeOptionWhereMeta(where);
    // 修复：应该 push 规范化后的 result，而不是原始的 where
    result && whereList.push(result);
  }
  return whereList;
}

export function normalizeOptionLimit(
  limit: Limit | undefined
): Limit | undefined {
  if (!limit || !isString(limit)) return undefined;
  if (!/^\s*(\d+)\s*(,\s*\d+)?\s*$/.test(limit)) return undefined;
  return limit;
}

export function normalizeOptionOrder(order: Order | string): Order | undefined {
  if (isString(order)) {
    return {
      field: order as string,
      sequence: OrderType.ASC
    };
  }
  if (!isObject(order)) return undefined;
  const orderMeta = order as Order;
  const field = orderMeta.field;
  const sequence = orderMeta.sequence;
  if (!field || !isString(field)) return undefined;
  const o: Order = {
    field,
    sequence: OrderType.ASC
  };
  // 修复：只有当 sequence 有效时才赋值，否则保持默认 ASC
  if (sequence && isOrderType(sequence)) {
    o.sequence = sequence;
  }
  return o;
}

export function normalizeOptionGroupBy(
  groupBy: GroupBy | undefined
): GroupBy | undefined {
  if (!groupBy || !isGroupByType(groupBy)) return undefined;
  return groupBy;
}

export function normalizeOptionHaving(
  having: Having | undefined
): Having | undefined {
  if (!having || !isHavingType(having)) return undefined;
  return having;
}

export function normalizeOptionJoinMeta(join: Join): Join | undefined {
  if (!join || !isObject(join)) return undefined;
  const name = join.name;
  const on = join.on;
  let type = join.type;
  if (!name) return undefined;
  if (!type) {
    type = JoinType.INNER_JOIN;
  }
  if (!isJoinType(type)) return undefined;
  const result = normalizeOptionWhere(on);
  if (!result) {
    delete join.on;
  }
  return join;
}

export function normalizeOptionJoin(join: Array<Join> | undefined) {
  if (!join || !isArray(join)) return undefined;
  const joinList = [];
  for (let index = 0; index < join.length; index++) {
    const joinMeta = join[index];
    const result = normalizeOptionJoinMeta(joinMeta);
    result && joinList.push(result);
  }
  return joinList;
}

export function normalizeOptionField(field: Field | string): Field | undefined {
  if (!field) return undefined;
  if (isString(field)) return { name: field as string, as: '' };
  if (!isObject(field)) return undefined;
  const fieldMeta = field as Field;
  const name = fieldMeta.name;
  const as = fieldMeta.as;
  if (!name) return undefined;
  return { name, as };
}
export function normalizeOptionFields(
  fields: Array<Field | string> | undefined
): Array<Field> {
  if (!fields || !isArray(fields) || !fields.length) return [];
  const fieldList = [];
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

export function returnAbnormalParameters(option: ReturnResult<any>) {
  return option.type === ReturnType.ERROR;
}
export function returnNormalParameters(option: ReturnResult<any>) {
  return option.type === ReturnType.PARAM || option.type === ReturnType.NONE;
}

export function normalizeSelectOptions(
  options: QueryOptions | string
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
      from: options as string
    };
    return returnOption;
  }
  const enterOptions = options as QueryOptions;
  if (!isObject(options) || !enterOptions.from) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  if (hasOwn(enterOptions, 'fields')) {
    enterOptions.fields = normalizeOptionFields(enterOptions.fields);
  }
  if (hasOwn(enterOptions, 'join')) {
    enterOptions.join = normalizeOptionJoin(enterOptions.join);
  }
  if (hasOwn(enterOptions, 'where')) {
    enterOptions.where = normalizeOptionWhere(enterOptions.where);
  }
  if (hasOwn(enterOptions, 'having')) {
    enterOptions.having = normalizeOptionHaving(enterOptions.having);
  }
  if (hasOwn(enterOptions, 'groupBy')) {
    enterOptions.groupBy = normalizeOptionGroupBy(enterOptions.groupBy);
  }
  if (hasOwn(enterOptions, 'order')) {
    enterOptions.order = normalizeOptionOrder(enterOptions.order!);
  }
  if (hasOwn(enterOptions, 'limit')) {
    enterOptions.limit = normalizeOptionLimit(enterOptions.limit);
  }
  returnOption.data = enterOptions;
  return returnOption;
}

export function normalizeUpdateSet(updateSet: SetMeta): SetMeta | undefined {
  if (!updateSet || !isUpdateSetMetaType(updateSet)) return undefined;
  return updateSet;
}

export function normalizeUpdateOptions(
  options: UpdateType
): ReturnResult<UpdateType> {
  const returnOption: ReturnResult<UpdateType> = {
    type: ReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }

  const enterOptions = options as UpdateType;

  if (!enterOptions.from) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'cannot find from source!';
    return returnOption;
  }
  const checkSet = normalizeUpdateSet(enterOptions.set);
  if (!checkSet) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Parameter set incorrect!';
    return returnOption;
  }
  if (enterOptions.where) {
    const where = normalizeOptionWhere(enterOptions.where);
    where && (enterOptions.where = where);
  }
  returnOption.data = enterOptions;
  return returnOption;
}

export function normalizeDeleteOptions(
  options: DeleteType | string
): ReturnResult<DeleteType> {
  const returnOption: ReturnResult<DeleteType> = {
    type: ReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }

  if (isString(options)) {
    returnOption.type = ReturnType.NONE;
    returnOption.data = {
      from: options as string
    };
    return returnOption;
  }
  const enterOptions = options as DeleteType;
  if (!enterOptions.from) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'cannot find from source!';
    return returnOption;
  }
  returnOption.data = {
    from: enterOptions.from
  };
  if (enterOptions.where) {
    const where = normalizeOptionWhere(enterOptions.where);
    where && (returnOption.data.where = where);
  }
  return returnOption;
}

export function normalizeInsertOptions(
  options: InsertType
): ReturnResult<InsertType> {
  const returnOption: ReturnResult<InsertType> = {
    type: ReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  const into = options.into;
  const values = options.values;
  if (!into) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters into!';
    return returnOption;
  }
  if (!values || !isArray(values) || !values.length) {
    returnOption.type = ReturnType.ERROR;
    returnOption.message = 'Invalid parameters values!';
    return returnOption;
  }
  const valueList = [];
  for (let index = 0; index < values.length; index++) {
    const insertValue = values[index];
    if (!isInsertValueType(insertValue)) continue;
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

export function normalizeDatabaseOptions(...args: Array<any>) {
  // 修复：使用 args.length 而非 arguments.length
  if (args.length === 1) {
    const firstP = args[0];
    if (isString(firstP)) {
      return normalizeDatabaseOptionsForInfo(args[0], {});
    }
    return normalizeDatabaseOptionsForOne(firstP);
  }
  if (args.length === 2) {
    return normalizeDatabaseOptionsForInfo(args[0], args[1]);
  }
  if (args.length === 3) {
    return normalizeDatabaseOptionsForInfo(args[0], args[1], args[2]);
  }
  return undefined;
}

function normalizeDatabaseOptionsForOne(
  options: DataBaseInfo
): DataBase | undefined {
  const tables = options.tables;
  if (tables && isObject(tables)) {
    const tableOptinos = normalizeStoreOptions(tables as TableDefine);
    if (!tableOptinos) {
      return undefined;
    }
    options.tables = tableOptinos;
  }
  return options as DataBase;
}

function normalizeDatabaseOptionsForInfo(
  db: string,
  fieldInfo: TableDefine,
  version?: number
): DataBase | undefined {
  const options: DataBase = {
    dname: db
  };
  if (version) {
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
