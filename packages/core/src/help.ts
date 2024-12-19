import { DatabasePlugin } from './constructor';
import { isObject, isFunction, isString, isArray, hasOwn } from '@dswda/shared';
import { warn } from './log';
import { ReturnOptions } from './common';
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
  queryOptions,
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
  JoinType
} from '@dswda/types';
import {
  ParameterReturnType,
  isJoinType,
  isWhereFieldType
} from './common/enum';
export function checkStore(store: AbstractDB) {
  if (!isObject(store)) return false;
  if (!store?.name) return false;
  return store instanceof AbstractDB;
}

export function checkPlugin(plugin: DatabasePlugin) {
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

export function normalizeOptionWhereMeta(
  whereMeta: WhereUple
): WhereUple | undefined {
  if (!whereMeta || !isObject(whereMeta)) return undefined;
  const whereMetaObj: WhereUple = {};
  function checkMetaValue(metaValue: WhereUpleValue) {
    const { attr, value } = metaValue;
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
    result && whereList.push(where);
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
  const { field, sequence } = order as Order;
  if (!field || !isString(field)) return undefined;
  const o: Order = {
    field,
    sequence: OrderType.ASC
  };
  if (!sequence || !isOrderType(sequence)) {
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
  let { name, on, type } = join;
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
  const { name, as } = field as Field;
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

export function returnAbnormalParameters(option: ReturnOptions<any>) {
  return option.type === ParameterReturnType.ERR;
}
export function returnNormalParameters(option: ReturnOptions<any>) {
  return (
    option.type === ParameterReturnType.PARAM ||
    option.type === ParameterReturnType.UNDEF
  );
}

export function normalizeSelectOptions(
  options: queryOptions | string
): ReturnOptions<queryOptions> {
  const returnOption: ReturnOptions<queryOptions> = {
    type: ParameterReturnType.PARAM
  };
  if (!options) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'pararmeter cannot be empty!';
    return returnOption;
  }
  if (isString(options)) {
    returnOption.type = ParameterReturnType.UNDEF;
    returnOption.data = {
      from: options as string
    };
    return returnOption;
  }
  const enterOptinos = options as queryOptions;
  if (!isObject(options) || !enterOptinos.from) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'Invalid parameters or non-existent from!';
    return returnOption;
  }
  if (hasOwn(enterOptinos, 'fields')) {
    enterOptinos.fields = normalizeOptionFields(enterOptinos.fields);
  }
  if (hasOwn(enterOptinos, 'join')) {
    enterOptinos.join = normalizeOptionJoin(enterOptinos.join);
  }
  if (hasOwn(enterOptinos, 'where')) {
    enterOptinos.where = normalizeOptionWhere(enterOptinos.where);
  }
  if (hasOwn(enterOptinos, 'having')) {
    enterOptinos.having = normalizeOptionHaving(enterOptinos.having);
  }
  if (hasOwn(enterOptinos, 'groupBy')) {
    enterOptinos.groupBy = normalizeOptionGroupBy(enterOptinos.groupBy);
  }
  if (hasOwn(enterOptinos, 'order')) {
    enterOptinos.order = normalizeOptionOrder(enterOptinos.order!);
  }
  if (hasOwn(enterOptinos, 'limit')) {
    enterOptinos.limit = normalizeOptionLimit(enterOptinos.limit);
  }
  returnOption.data = enterOptinos;
  return returnOption;
}

export function normalizeUpdateSet(updateSet: SetMeta): SetMeta | undefined {
  if (!updateSet || !isUpdateSetMetaType(updateSet)) return undefined;
  return updateSet;
}

export function normalizeUpdateOptions(
  options: UpdateType
): ReturnOptions<UpdateType> {
  const returnOption: ReturnOptions<UpdateType> = {
    type: ParameterReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'pInvalid parameters or non-existent from!';
    return returnOption;
  }

  const enterOptions = options as UpdateType;

  if (!enterOptions.from) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'cannot find from source!';
    return returnOption;
  }
  const checkSet = normalizeUpdateSet(enterOptions.set);
  if (!checkSet) {
    returnOption.type = ParameterReturnType.ERR;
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
): ReturnOptions<DeleteType> {
  const returnOption: ReturnOptions<DeleteType> = {
    type: ParameterReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'pInvalid parameters or non-existent from!';
    return returnOption;
  }

  if (isString(options)) {
    returnOption.type = ParameterReturnType.UNDEF;
    returnOption.data = {
      from: options as string
    };
    return returnOption;
  }
  const enterOptions = options as DeleteType;
  if (!enterOptions.from) {
    returnOption.type = ParameterReturnType.ERR;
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
): ReturnOptions<InsertType> {
  const returnOption: ReturnOptions<InsertType> = {
    type: ParameterReturnType.PARAM
  };
  if (!options || !isObject(options)) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'pInvalid parameters or non-existent from!';
    return returnOption;
  }
  const { into, values } = options;
  if (!into) {
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'Invalid parameters into!';
    return returnOption;
  }
  if (!values || !isArray(values) || !values.length) {
    returnOption.type = ParameterReturnType.ERR;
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
    returnOption.type = ParameterReturnType.ERR;
    returnOption.message = 'Invalid parameters values!';
    return returnOption;
  }
  returnOption.data = { into, values: valueList };
  return returnOption;
}
