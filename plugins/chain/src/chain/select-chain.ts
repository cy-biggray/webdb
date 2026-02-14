import { normalizeSelectOptions, returnAbnormalParameters } from '@dswda/core';
import { API, OrderType, QueryOptions } from '@dswda/types';

import ChainStore from '../chain-store';

import { Node, readNodeSource } from '../material/Node';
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
] as const;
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
] as const;

export interface WhereChain {
  eq(field: string, value: unknown): this;
  above(field: string, value: unknown): this;
  aboveOrEq(field: string, value: unknown): this;
  below(field: string, value: unknown): this;
  belowOrEq(field: string, value: unknown): this;
  like(field: string, value: unknown): this;
  between(left: unknown, right: unknown): this;
  and(field: string, value: unknown): this;
}

interface SelectChain extends WhereChain {
  field(field: string, as?: string): this;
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

class SelectChain extends ChainStore {
  rootNode: Node;
  constructor(public api: API, table: string, as?: string) {
    const rootNode = new Node(selectRoot(table, as));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(selectMethods);
  }

  normalizeOptions(): QueryOptions {
    const rootSource = readNodeSource<QueryOptions>(this.rootNode);
    const normalizeOption = normalizeSelectOptions(rootSource);
    if (returnAbnormalParameters(normalizeOption)) {
      return rootSource;
    }
    return normalizeOption.data ?? rootSource;
  }

  async end() {
    const options: QueryOptions = this.assembleOptions().normalizeOptions();
    const result = await this.api.select(options);
    return result;
  }
}

export default SelectChain;
