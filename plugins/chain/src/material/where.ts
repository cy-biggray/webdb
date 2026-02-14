import { MaterialReturn, Operator, WhereUple } from '@dswda/types';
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
import {
  ConditionArgs,
  ConditionMap,
  ConditionValue,
  normalizeConditionOptions
} from './utils';
import { assign } from '@dswda/shared';
import { Node, readNodeSource } from './Node';

export function where(field: string, value: ConditionValue): MaterialReturn;
export function where(
  field: string,
  operator: Operator,
  value: ConditionValue
): MaterialReturn;
export function where(condition: ConditionMap): MaterialReturn;
export function where(...args: ConditionArgs): MaterialReturn {
  const options: WhereUple | undefined = normalizeConditionOptions(...args);
  function push(this: WhereUple, node: Node) {
    assign(this, readNodeSource<WhereUple>(node));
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
export function eq(field: string, value: ConditionValue): MaterialReturn {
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
export function above(field: string, value: ConditionValue): MaterialReturn {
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
export function aboveOrEq(
  field: string,
  value: ConditionValue
): MaterialReturn {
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
export function below(field: string, value: ConditionValue): MaterialReturn {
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
export function belowOrEq(
  field: string,
  value: ConditionValue
): MaterialReturn {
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

export function like(field: string, value: ConditionValue): MaterialReturn {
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

export function between(
  left: ConditionValue,
  right: ConditionValue
): MaterialReturn {
  return {
    node: BETWEEN,
    source: {
      left,
      right
    }
  };
}

export function or(field: string, value: ConditionValue): MaterialReturn;
export function or(
  field: string,
  operator: Operator,
  value: ConditionValue
): MaterialReturn;
export function or(condition: ConditionMap): MaterialReturn;
export function or(...args: ConditionArgs): MaterialReturn {
  const options = normalizeConditionOptions(...args);
  return {
    node: OR,
    independent: true,
    source: options
  };
}

export function and(field: string, value: ConditionValue): MaterialReturn;
export function and(
  field: string,
  operator: Operator,
  value: ConditionValue
): MaterialReturn;
export function and(condition: ConditionMap): MaterialReturn;
export function and(...args: ConditionArgs): MaterialReturn {
  const options = normalizeConditionOptions(...args);
  return {
    node: AND,
    source: options
  };
}
