import { assign, hasOwn, isArray, isObject, isString } from '@dswda/shared';
import { WhereField, WhereUple } from '@dswda/types';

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
      meta[key].attr = WhereField.EQUAL;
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
