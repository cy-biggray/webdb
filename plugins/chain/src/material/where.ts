import { MaterialReturn, Operator, RSA, WhereUple } from '@dswda/types';
import {
  ABOVE,
  ABOVE_OR_EQ,
  AND,
  BELOW,
  BELOW_OR_EQ,
  BETWEEN,
  EQ,
  LIKE,
  OR,
  WHERE
} from './constants';
import { normalizeConditionOptions } from './utils';
import { assign } from '@dswda/shared';
import { Node } from './Node';

export function where(field: string, value: any): MaterialReturn;
export function where(
  field: string,
  operator: Operator,
  value: any
): MaterialReturn;
export function where(condition: {
  [key in string]: any | [Operator, any];
}): MaterialReturn;
// export function where(arg1: any, arg2: any, arg3: any): MaterialReturn {
export function where(...args: Array<any>): MaterialReturn {
  const options: WhereUple | undefined = normalizeConditionOptions(...args);
  function push(this: RSA, node: Node) {
    assign(this, node.source);
  }
  return {
    push,
    independent: true,
    child: [AND, EQ, ABOVE, ABOVE_OR_EQ, BELOW, BELOW_OR_EQ, LIKE, BETWEEN],
    node: WHERE,
    source: options
  };
}

// 等于
export function eq(field: string, value: any): MaterialReturn {
  return {
    node: EQ,
    source: {
      [field]: {
        attr: '=',
        value
      }
    }
  };
}

// 大于
export function above(field: string, value: any): MaterialReturn {
  return {
    node: ABOVE,
    source: {
      [field]: {
        attr: '>',
        value
      }
    }
  };
}

// 大于等于
export function aboveOrEq(field: string, value: any): MaterialReturn {
  return {
    node: ABOVE_OR_EQ,
    source: {
      [field]: {
        attr: '>=',
        value
      }
    }
  };
}

// 小于
export function below(field: string, value: any): MaterialReturn {
  return {
    node: BELOW,
    source: {
      [field]: {
        attr: '<',
        value
      }
    }
  };
}

// 小于等于
export function belowOrEq(field: string, value: any): MaterialReturn {
  return {
    node: BELOW_OR_EQ,
    source: {
      [field]: {
        // 修复：应该是 '<=' 而不是 '<'
        attr: '<=',
        value
      }
    }
  };
}

export function like(field: string, value: any): MaterialReturn {
  return {
    node: LIKE,
    source: {
      [field]: {
        attr: 'like',
        value
      }
    }
  };
}

export function between(left: any, right: any): MaterialReturn {
  return {
    node: BETWEEN,
    source: {
      left,
      right
    }
  };
}

export function or(field: string, value: any): MaterialReturn;
export function or(
  field: string,
  operator: Operator,
  value: any
): MaterialReturn;
export function or(condition: {
  [key in string]: any | [Operator, any];
}): MaterialReturn;
// export function or(arg1: any, arg2: any, arg3: any): MaterialReturn {
export function or(...args: Array<any>): MaterialReturn {
  const options = normalizeConditionOptions(...args);
  return {
    node: OR,
    independent: true,
    source: options
  };
}

export function and(field: string, value: any): MaterialReturn;
export function and(
  field: string,
  operator: Operator,
  value: any
): MaterialReturn;
export function and(condition: {
  [key in string]: any | [Operator, any];
}): MaterialReturn;
// export function and(arg1: any, arg2: any, arg3: any): MaterialReturn {
export function and(...args: Array<any>): MaterialReturn {
  const options = normalizeConditionOptions(...args);
  return {
    node: AND,
    source: options
  };
}
