import { normalizeSelectOptions, returnAbnormalParameters } from '@dswda/core';
import { API, OrderType, QueryOptions } from '@dswda/types';

import chainStore from '../chain-store';

import { Node } from '../material/Node';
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
  JOIN,
  LIKE,
  LIMIT,
  MAX,
  MIN,
  ON,
  ORDER,
  selectRoot,
  SUM,
  WHERE
} from '../material';

export const whereMethods = [
  EQ,
  ABOVE,
  ABOVE_OR_EQ,
  BELOW,
  BELOW_OR_EQ,
  LIKE,
  BETWEEN,
  AND
];
const selectMethods = [
  FIELD,
  FIELDS,
  JOIN,
  ON,
  WHERE,
  ORDER,
  LIMIT,
  MIN,
  MAX,
  COUNT,
  SUM,
  AVG,

  ...whereMethods
];

export interface WhereChain {
  eq(field: string, value: any): this;
  above(field: string, value: any): this;
  aboveOrEq(field: string, value: any): this;
  below(field: string, value: any): this;
  belowOrEq(field: string, value: any): this;
  like(field: string, value: any): this;
  between(left: any, right: any): this;
  and(field: string, value: any): this;
}

interface SelectChain extends WhereChain {
  field(field: string, as?: any): this;
  fields(...args: Array<string>): this;
  join(table: string): this;
  on(field: string): this;
  where(table: string): this;
  order(field: string, sequence: OrderType): this;
  limit(limit: string): this;
  min(field: string, as?: string): this;
  max(field: string, as?: string): this;
  count(field: string, as?: string): this;
  sum(field: string, as?: string): this;
  avg(field: string, as?: string): this;
}

class SelectChain extends chainStore {
  rootNode: Node;
  constructor(public api: API, table: string, as?: string) {
    const rootNode = new Node(selectRoot(table, as));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(selectMethods);
  }

  normalizeOptions(): QueryOptions {
    const normalizeOption = normalizeSelectOptions(this.rootNode.source);
    if (returnAbnormalParameters(normalizeOption)) {
      return this.rootNode.source;
    }
    return normalizeOption.data ?? this.rootNode.source;
  }

  async end() {
    const options: QueryOptions = this.assembleOptions().normalizeOptions();
    const result = await this.api.select(options);
    return result;
  }
}

export default SelectChain;
