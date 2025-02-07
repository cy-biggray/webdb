import { normalizeUpdateOptions, returnAbnormalParameters } from '@dswda/core';
import { RSA, UpdateType } from '@dswda/types';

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
import { updateRoot } from '../material';

const updateMethods = ['set', 'where'];

interface UpdateChain {
  where(table: string): this;
  set(value: RSA): this;
}

class UpdateChain extends chainStore {
  core: DswdaChain;
  rootNode: Node;
  constructor(core: DswdaChain, table: string) {
    const rootNode = new Node(updateRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.core = core;
    this.extend(updateMethods);
  }

  normalizeOptions(): UpdateType {
    const normalizeOption = normalizeUpdateOptions(this.rootNode.source);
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
    if (isObject(result)) return objToArray(result);
    return [];
  }

  async end() {
    const options: UpdateType = this.assembleOptions().normalizeOptions();
    const result = await this.core.dbManager.db!.update(options);
    return result;
  }
}

export default UpdateChain;
