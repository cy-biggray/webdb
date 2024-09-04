import ChainStore from '../chain-store';
import { DeleteType } from '@dswda/collection';
import {
  normalizeDeleteOptions,
  ExtractAllKey,
  returnAbnormalParameters
} from '@dswda/core';
import { DswdaChain, SmallUple } from '..';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';

export type DeleteChainMethod = ExtractAllKey<DeleteType> | SmallUple;
const deleteMethods: Array<DeleteChainMethod> = ['from', 'where', 'whereUple'];

class DeleteChain extends ChainStore {
  core: DswdaChain;
  constructor(core: DswdaChain) {
    super();
    this.core = core;
    this.extend<DeleteChainMethod>(deleteMethods);
  }

  view() {
    return this.mergeOptions(this.normalizeOptions());
  }

  normalizeOptions(): DeleteType {
    const options: DeleteType = {
      from: ''
    };

    if (!this.store.size) return options;
    for (const [key, value] of this.store) {
      options[key as keyof DeleteType] = value;
    }

    const normalizeOption = normalizeDeleteOptions(options);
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
    const options: DeleteType = this.mergeOptions(this.normalizeOptions());
    const result = await this.core.dbManager.db?.del(options);
    return result;
  }
}
export default DeleteChain;
