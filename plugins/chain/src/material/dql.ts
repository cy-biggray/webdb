import {
  Field,
  Join,
  JoinType,
  MaterialReturn,
  Operator,
  OrderType,
  QueryOptions,
  RSA,
  WhereUple
} from '@dswda/types';
import {
  ABOVE,
  ABOVE_OR_EQ,
  AND,
  AVG,
  BELOW,
  BELOW_OR_EQ,
  BETWEEN,
  COUNT,
  EQ,
  FIELD,
  FIELDS,
  GROUP_BY,
  HAVING,
  JOIN,
  LIKE,
  LIMIT,
  MAX,
  MIN,
  ON,
  ORDER,
  SELECT_ROOT,
  SUM,
  TYPE,
  WHERE
} from './constants';
import { normalizeConditionOptions } from './utils';
import { assign } from '@dswda/shared';
import { Node } from './Node';

// QueryOptions -> Field
export function field(field: string, as?: string): MaterialReturn {
  return {
    node: FIELD,
    independent: true,
    source: {
      name: field,
      as
    }
  };
}

// QueryOptions -> join -> name & as
export type JoinChildType = 'on' | 'type';
export function join(
  name: string,
  as?: string
): MaterialReturn<(this: Join, node: Node) => void> {
  const source: Join = {
    name,
    as,
    on: [],
    type: JoinType.INNER_JOIN
  };
  const child: Array<JoinChildType> = [ON, TYPE];
  function push(this: Join, node: Node) {
    const { name } = node;
    switch (name) {
      case TYPE:
        this.type = node.source;
        break;
      case ON:
        addOn(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child,
    node: JOIN,
    source
  };
  function addOn(node: Node) {
    if (!source.on) {
      source.on = [];
    }
    source.on.push(node.source);
  }
}

export type JoinOnChildType =
  | 'and'
  | 'eq'
  | 'above'
  | 'aboveOrEq'
  | 'below'
  | 'belowOrEq'
  | 'like'
  | 'between';

export function on(field: string, value: any): MaterialReturn;
export function on(
  field: string,
  operator: Operator,
  value: any
): MaterialReturn;
export function on(condition: {
  [key in string]: any | [Operator, any];
}): MaterialReturn;
// export function on(arg1: any, arg2: any, arg3: any): MaterialReturn {
export function on(...args: Array<any>): MaterialReturn {
  const options = normalizeConditionOptions(...args);

  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case AND:
      case EQ:
      case ABOVE:
      case ABOVE_OR_EQ:
      case BELOW:
      case BELOW_OR_EQ:
      case LIKE:
      case BETWEEN:
        assign(this, node.source);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [AND, EQ, ABOVE, ABOVE_OR_EQ, BELOW, BELOW_OR_EQ, LIKE, BETWEEN],
    node: ON,
    source: options
  };
}

export function selectRoot(from: string, as?: string): MaterialReturn {
  const options: QueryOptions = {
    from,
    as
  };
  function addField(field: Field) {
    if (!options.fields) {
      options.fields = [];
    }
    options.fields.push(field);
  }
  function addJoin(join: Join) {
    if (!options.join) {
      options.join = [];
    }
    options.join.push(join);
  }
  function addWhere(whereUple: WhereUple) {
    if (!options.where) {
      options.where = [];
    }
    options.where.push(whereUple);
  }

  function addStatistic(node: Node) {
    if (!options.statistic) {
      options.statistic = {};
    }
    assign(options.statistic, { [node.name]: node.source });
  }
  function push(this: RSA, node: Node) {
    const { name, source } = node;
    switch (name) {
      case FIELD:
        addField(source);
        break;
      case JOIN:
        addJoin(source);
        break;
      case WHERE:
        addWhere(source);
        break;
      case HAVING:
        options.having = source;
        break;
      case GROUP_BY:
        options.groupBy = source;
        break;
      case ORDER:
        options.order = source;
        break;
      case LIMIT:
        options.limit = source;
        break;
      case MIN:
      case MAX:
      case COUNT:
      case SUM:
      case AVG:
        addStatistic(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [
      FIELD,
      FIELDS,
      JOIN,
      WHERE,
      HAVING,
      GROUP_BY,
      ORDER,
      LIMIT,
      MIN,
      MAX,
      COUNT,
      SUM,
      AVG
    ],
    node: SELECT_ROOT,
    source: options
  };
}

export function order(field: string, sequence: OrderType): MaterialReturn {
  return {
    node: ORDER,
    source: {
      field,
      sequence
    }
  };
}

export function limit(limit: string): MaterialReturn {
  return {
    node: LIMIT,
    source: limit
  };
}
