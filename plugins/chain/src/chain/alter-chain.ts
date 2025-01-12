import ChainStore from '../chain-store';
import { ExtractAllKey, AlterTable } from '@dswda/types';
import { DswdaChain, SmallUple } from '..';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';

export type AlterChainMethod = ExtractAllKey<AlterTable> | SmallUple;
const alterMethods: Array<AlterChainMethod> = ['name', 'actions'];

class AlterChain extends ChainStore {
  core: DswdaChain;
  constructor(core: DswdaChain) {
    super();
    this.core = core;
    this.extend<AlterChainMethod>(alterMethods);
  }

  view() {
    return this.mergeOptions(this.normalizeOptions());
  }

  normalizeOptions(): AlterTable {
    const options: AlterTable = {
      name: '',
      actions: []
    };

    if (!this.store.size) return options;
    for (const [key, value] of this.store) {
      options[key as keyof AlterTable] = value;
    }

    return options;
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
    const options: AlterTable = this.mergeOptions(this.normalizeOptions());
    const result = await this.core.dbManager.db!.alterTable(options);
    return result;
  }
}
export default AlterChain;
