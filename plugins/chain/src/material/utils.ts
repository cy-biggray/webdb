import { assign, hasOwn, isArray, isObject, isString } from '@dswda/shared';
import { Operator, WhereField, WhereUple } from '@dswda/types';

export type ConditionValue = unknown;
export type ConditionTuple = [WhereField, ConditionValue];
export type ConditionValueTuple = [ConditionValue, WhereField];
export type ConditionMap = Record<string, ConditionValue | ConditionTuple>;
export type ConditionArgs =
  | [condition: ConditionMap]
  | [field: string, value: ConditionValue]
  | [field: string, operator: Operator, value: ConditionValue];

function isWhereField(value: unknown): value is WhereField {
  return (
    isString(value) && Object.values(WhereField).some(item => item === value)
  );
}

export function normalizeConditionOptions(...args: ConditionArgs) {
  if (args.length === 1) {
    return normalizeConditionOptionsForOne(args[0]);
  }
  if (args.length === 2) {
    return normalizeConditionOptionsForTwo(args[0], args[1]);
  }
  if (args.length === 3) {
    return normalizeConditionOptionsForThree(args[0], args[1], args[2]);
  }
  return undefined;
}

function isWhereTuple(value: unknown): value is ConditionTuple {
  return isArray(value) && value.length >= 2;
}

function isWhereValueTuple(value: unknown): value is ConditionValueTuple {
  return isArray(value) && value.length >= 2;
}

function normalizeConditionOptionsForOne(arg: unknown): WhereUple | undefined {
  if (!isObject(arg)) {
    return undefined;
  }
  const result: WhereUple = {};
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
      meta[key].attr = WhereField.EQUAL;
      meta[key].value = value;
      assign(result, meta);
      continue;
    }
    if (isWhereTuple(value)) {
      meta[key].attr = value[0];
      meta[key].value = value[1];
      assign(result, meta);
      continue;
    }
  }
  return result;
}

export function normalizeConditionOptionsForTwo(
  arg1: unknown,
  arg2: unknown
): WhereUple | undefined {
  if (!isString(arg1)) {
    return undefined;
  }
  const result: WhereUple = {};
  const meta: WhereUple = {
    [arg1]: {
      attr: WhereField.EQUAL,
      value: undefined
    }
  };
  if (isWhereValueTuple(arg2)) {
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
  arg1: unknown,
  arg2: unknown,
  arg3: unknown
): WhereUple | undefined {
  if (!isString(arg1) || !isWhereField(arg2)) {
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
