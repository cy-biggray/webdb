import ChainStore from '../chain-store';
import { DeleteType } from '@dswda/types';
import { normalizeDeleteOptions, returnAbnormalParameters } from '@dswda/core';
import { DswdaChain } from '..';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';
import { deleteRoot } from '../material';
import { Node } from '../material/Node';

const deleteMethods = ['where'];

interface DeleteChain {
  where(table: string): this;
}

class DeleteChain extends ChainStore {
  core: DswdaChain;
  rootNode: Node;
  constructor(core: DswdaChain, table: string) {
    const rootNode = new Node(deleteRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.core = core;
    this.extend(deleteMethods);
  }

  normalizeOptions(): DeleteType {
    const normalizeOption = normalizeDeleteOptions(this.rootNode.source);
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
    const options: DeleteType = this.assembleOptions().normalizeOptions();
    const result = await this.core.dbManager.db!.del(options);
    return result;
  }
}
export default DeleteChain;
