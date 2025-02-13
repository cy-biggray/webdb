import { normalizeInsertOptions, returnAbnormalParameters } from '@dswda/core';
import { API, InsertType, RSA } from '@dswda/types';

import chainStore from '../chain-store';
import { ADD, ADDS, insertRoot } from '../material';
import { Node } from '../material/Node';

const insertMethods = [ADD, ADDS];

interface InsertChain {
  add(value: RSA): this;
  adds(values: Array<RSA>): this;
}

class InsertChain extends chainStore {
  rootNode: Node;
  constructor(public api: API, table: string) {
    const rootNode = new Node(insertRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(insertMethods);
  }

  normalizeOptions(): InsertType {
    const normalizeOption = normalizeInsertOptions(this.rootNode.source);
    if (returnAbnormalParameters(normalizeOption)) {
      return this.rootNode.source;
    }
    return normalizeOption.data ?? this.rootNode.source;
  }

  async end() {
    const options: InsertType = this.assembleOptions().normalizeOptions();
    const result = await this.api.insert(options);
    return result;
  }
}

export default InsertChain;
