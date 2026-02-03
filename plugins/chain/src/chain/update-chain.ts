import { normalizeUpdateOptions, returnAbnormalParameters } from '@dswda/core';
import { API, RSA, UpdateType } from '@dswda/types';

import ChainStore from '../chain-store';

import { Node } from '../material/Node';
import { SET, updateRoot, WHERE } from '../material';
import { whereMethods } from './select-chain';

const updateMethods = [SET, WHERE, ...whereMethods];

interface UpdateChain {
  where(table: string): this;
  set(value: RSA): this;
  eq(field: string, value: any): this;
  above(field: string, value: any): this;
  aboveOrEq(field: string, value: any): this;
  below(field: string, value: any): this;
  belowOrEq(field: string, value: any): this;
  like(field: string, value: any): this;
  between(left: any, right: any): this;
  and(field: string, value: any): this;
}

class UpdateChain extends ChainStore {
  rootNode: Node;
  constructor(public api: API, table: string) {
    const rootNode = new Node(updateRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(updateMethods);
  }

  normalizeOptions(): UpdateType {
    const normalizeOption = normalizeUpdateOptions(this.rootNode.source);
    if (returnAbnormalParameters(normalizeOption)) {
      return this.rootNode.source;
    }
    return normalizeOption.data ?? this.rootNode.source;
  }

  async end() {
    const options: UpdateType = this.assembleOptions().normalizeOptions();
    const result = await this.api.update(options);
    return result;
  }
}

export default UpdateChain;
