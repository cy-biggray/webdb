import {
  ExtractAllKey,
  normalizeInsertOptions,
  returnAbnormalParameters
} from '@dswda/core';

import chainStore from '../chain-store';
import { InsertType } from '@dswda/collection';
import { DswdaChain, SmallUple } from '..';
import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';

export type InsertChainMethod = ExtractAllKey<InsertType> | SmallUple;

const insertMethods: Array<InsertChainMethod> = [
  'into',
  'values',
  'insertValue'
];

class InsertChain extends chainStore {
  core: DswdaChain;
  constructor(core: DswdaChain) {
    super();
    this.core = core;
    this.extend<InsertChainMethod>(insertMethods);
  }

  view() {
    return this.mergeOptions(this.normalizeOptions());
  }

  normalizeOptions(): InsertType {
    const options: InsertType = {
      into: ''
    };

    if (!this.store.size) return options;

    for (const [key, value] of this.store) {
      options[key as keyof InsertType] = value;
    }

    const normalizeOption = normalizeInsertOptions(options);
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
    const options: InsertType = this.mergeOptions(this.normalizeOptions());
    const result = await this.core.dbManager.db?.insert(options);
    return result;
  }
}

export default InsertChain;
