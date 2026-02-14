import {
  Field,
  Join,
  JoinType,
  MaterialReturn,
  Operator,
  OrderType,
  QueryOptions,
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
import {
  ConditionArgs,
  ConditionMap,
  ConditionValue,
  normalizeConditionOptions
} from './utils';
import { assign } from '@dswda/shared';
import { Node, readNodeSource } from './Node';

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
): MaterialReturn<Join, (this: Join, node: Node) => void> {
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
        this.type = readNodeSource<JoinType>(node);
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
    source.on.push(readNodeSource<WhereUple>(node));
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

export function on(field: string, value: ConditionValue): MaterialReturn;
export function on(
  field: string,
  operator: Operator,
  value: ConditionValue
): MaterialReturn;
export function on(condition: ConditionMap): MaterialReturn;
export function on(...args: ConditionArgs): MaterialReturn {
  const options = normalizeConditionOptions(...args);

  function push(this: WhereUple, node: Node) {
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
        assign(this, readNodeSource<WhereUple>(node));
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
    assign(options.statistic, {
      [node.name]: readNodeSource<Record<string, unknown>>(node)
    });
  }
  function push(this: QueryOptions, node: Node) {
    const { name, source } = node;
    switch (name) {
      case FIELD:
        addField(source as Field);
        break;
      case JOIN:
        addJoin(source as Join);
        break;
      case WHERE:
        addWhere(source as WhereUple);
        break;
      case HAVING:
        this.having = source as string;
        break;
      case GROUP_BY:
        this.groupBy = source as string;
        break;
      case ORDER:
        this.order = source as QueryOptions['order'];
        break;
      case LIMIT:
        this.limit = source as string;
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
