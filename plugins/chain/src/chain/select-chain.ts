import {
  ExtractAllKey,
  normalizeSelectOptions,
  returnAbnormalParameters
} from '@dswda/core';

import chainStore from '../chain-store';
import { DswdaChain, SmallUple } from '..';
import { queryOptions } from '@dswda/collection';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';

export type SelectChainMethod = ExtractAllKey<queryOptions> | SmallUple;

const selectMethods: Array<SelectChainMethod> = [
  'from',
  'field',
  'fieldMeta',
  'join',
  'JoinMeta',
  'where',
  'whereUple',
  'having',
  'groupBy',
  'order',
  'limit'
];

class SelectChain extends chainStore {
  core: DswdaChain;
  constructor(
    core: DswdaChain,
    private initialValue: any,
    private valueParams: any
  ) {
    super();
    this.core = core;
    this.extend<SelectChainMethod>(selectMethods);
  }

  view() {
    return this.mergeOptions(this.normalizeOptions());
  }

  normalizeOptions(): queryOptions {
    const options: queryOptions = {
      from: ''
    };

    if (!this.store.size) return options;

    for (const [key, value] of this.store) {
      options[key as keyof queryOptions] = value;
    }

    const normalizeOption = normalizeSelectOptions(options);
    if (returnAbnormalParameters(normalizeOption)) {
      return options;
    }
    return normalizeOption.data ?? options;
  }

  async toArray() {
    const result = await this.end();
    if (isArray(result)) return result;
    if (isUnf(result)) return [];
    if (isBaseType(result)) {
      return [result];
    }
    if (isObject(result)) return objToArray(result);
    return [];
  }

  async end() {
    const options: queryOptions = this.mergeOptions(this.normalizeOptions());
    const result = await this.core.dbManager.db?.select(options);
    return result;
  }
}

export default SelectChain;
