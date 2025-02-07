import { MaterialReturn, Operator, RSA, WhereUple } from '@dswda/types';
import { WHERE } from './constants';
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
    child: [
      'and',
      'eq',
      'above',
      'aboveOrEq',
      'below',
      'belowOrEq',
      'like',
      'between'
    ],
    node: WHERE,
    source: options
  };
}

// 等于
export function eq(field: string, value: any): MaterialReturn {
  return {
    node: 'eq',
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
    node: 'above',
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
    node: 'aboveOrEq',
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
    node: 'below',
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
    node: 'belowOrEq',
    source: {
      [field]: {
        attr: '<',
        value
      }
    }
  };
}

export function like(field: string, value: any): MaterialReturn {
  return {
    node: 'like',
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
    node: 'between',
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
    node: 'or',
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
    node: 'and',
    source: options
  };
}
