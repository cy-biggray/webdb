import { normalizeUpdateOptions, returnAbnormalParameters } from '@dswda/core';
import { API, RSA, UpdateType } from '@dswda/types';

import chainStore from '../chain-store';

import { Node } from '../material/Node';
import { updateRoot } from '../material';

const updateMethods = ['set', 'where'];

interface UpdateChain {
  where(table: string): this;
  set(value: RSA): this;
}

class UpdateChain extends chainStore {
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
