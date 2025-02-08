import ChainStore from '../chain-store';
import { API, DeleteType } from '@dswda/types';
import { normalizeDeleteOptions, returnAbnormalParameters } from '@dswda/core';

import { deleteRoot } from '../material';
import { Node } from '../material/Node';

const deleteMethods = ['where'];

interface DeleteChain {
  where(table: string): this;
}

class DeleteChain extends ChainStore {
  rootNode: Node;
  constructor(public api: API, table: string) {
    const rootNode = new Node(deleteRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(deleteMethods);
  }

  normalizeOptions(): DeleteType {
    const normalizeOption = normalizeDeleteOptions(this.rootNode.source);
    if (returnAbnormalParameters(normalizeOption)) {
      return this.rootNode.source;
    }
    return normalizeOption.data ?? this.rootNode.source;
  }

  async end() {
    const options: DeleteType = this.assembleOptions().normalizeOptions();
    const result = await this.api.del(options);
    return result;
  }
}
export default DeleteChain;
