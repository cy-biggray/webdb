import {
  ExtractAllKey,
  normalizeUpdateOptions,
  returnAbnormalParameters
} from '@dswda/core';

import chainStore from '../chain-store';
import { UpdateType } from '@dswda/collection';
import { DswdaChain, SmallUple } from '..';
import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';

export type UpdateChainMethod = ExtractAllKey<UpdateType> | SmallUple;

const updateMethods: Array<UpdateChainMethod> = [
  'from',
  'set',
  'where',
  'whereMeta'
];

class UpdateChain extends chainStore {
  core: DswdaChain;
  constructor(core: DswdaChain) {
    super();
    this.core = core;
    this.extend<UpdateChainMethod>(updateMethods);
  }

  view() {
    return this.mergeOptions(this.normalizeOptions());
  }

  normalizeOptions(): UpdateType {
    const options: UpdateType = {
      from: '',
      set: {}
    };

    if (!this.store.size) return options;

    for (const [key, value] of this.store) {
      options[key as keyof UpdateType] = value;
    }

    const normalizeOption = normalizeUpdateOptions(options);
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
    const options: UpdateType = this.mergeOptions(this.normalizeOptions());
    const result = await this.core.dbManager.db?.update(options);
    return result;
  }
}

export default UpdateChain;
