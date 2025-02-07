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
import { FIELD, JOIN } from './constants';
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
  const child: Array<JoinChildType> = ['on', 'type'];
  function push(this: Join, node: Node) {
    const { name } = node;
    switch (name) {
      case 'type':
        this.type = node.source;
        break;
      case 'on':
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
      case 'and':
      case 'eq':
      case 'above':
      case 'aboveOrEq':
      case 'below':
      case 'belowOrEq':
      case 'like':
      case 'between':
        assign(this, node.source);
        break;
    }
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
    node: 'on',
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
      case 'field':
        addField(source);
        break;
      case 'join':
        addJoin(source);
        break;
      case 'where':
        addWhere(source);
        break;
      case 'having':
        options.having = source;
        break;
      case 'groupBy':
        options.groupBy = source;
        break;
      case 'order':
        options.order = source;
        break;
      case 'limit':
        options.limit = source;
        break;
      case 'min':
      case 'max':
      case 'count':
      case 'sum':
      case 'avg':
        addStatistic(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [
      'field',
      'fields',
      'join',
      'where',
      'having',
      'groupBy',
      'order',
      'limit',
      'min',
      'max',
      'count',
      'sum',
      'avg'
    ],
    node: 'selectRoot',
    source: options
  };
}

export function order(field: string, sequence: OrderType): MaterialReturn {
  return {
    node: 'order',
    source: {
      field,
      sequence
    }
  };
}

export function limit(limit: string): MaterialReturn {
  return {
    node: 'limit',
    source: limit
  };
}
