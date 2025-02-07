import { normalizeSelectOptions, returnAbnormalParameters } from '@dswda/core';
import { OrderType, QueryOptions } from '@dswda/types';

import chainStore from '../chain-store';
import { DswdaChain } from '..';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';

import { Node } from '../material/Node';
import { selectRoot } from '../material';

export const whereMethods = [
  'eq',
  'above',
  'aboveOrEq',
  'below',
  'belowOrEq',
  'like',
  'between',
  'and'
];
const selectMethods = [
  'field',
  'fields',
  'join',
  'on',
  'where',
  'order',
  'limit',
  'min',
  'max',
  'count',
  'sum',
  'avg',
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
  core: DswdaChain;
  rootNode: Node;
  constructor(core: DswdaChain, table: string, as?: string) {
    const rootNode = new Node(selectRoot(table, as));
    super(rootNode);
    this.rootNode = rootNode;
    this.core = core;
    this.extend(selectMethods);
  }

  normalizeOptions(): QueryOptions {
    const normalizeOption = normalizeSelectOptions(this.rootNode.source);
    if (returnAbnormalParameters(normalizeOption)) {
      return this.rootNode.source;
    }
    return normalizeOption.data ?? this.rootNode.source;
  }

  async toArray() {
    const result = await this.end();
    if (isArray(result)) return result;
    if (isUnf(result)) return [];
    if (isBaseType(result)) {
      return [result];
    }
    if (isObject(result)) return objToArray(result?.result);
    return [];
  }

  async end() {
    const options: QueryOptions = this.assembleOptions().normalizeOptions();
    const result = await this.core.dbManager.db?.select(options);
    return result;
  }
}

export default SelectChain;
