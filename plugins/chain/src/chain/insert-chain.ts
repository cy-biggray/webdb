import { normalizeInsertOptions, returnAbnormalParameters } from '@dswda/core';
import { API, InsertType, InsertTypeMeta } from '@dswda/types';

import ChainStore from '../chain-store';
import { ADD, ADDS, insertRoot } from '../material';
import { Node, readNodeSource } from '../material/Node';

const insertMethods = [ADD, ADDS] as const;

interface InsertChain {
  add(value: InsertTypeMeta): this;
  adds(values: Array<InsertTypeMeta>): this;
}

class InsertChain extends ChainStore {
  rootNode: Node;
  constructor(public api: API, table: string) {
    const rootNode = new Node(insertRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(insertMethods);
  }

  normalizeOptions(): InsertType {
    const rootSource = readNodeSource<InsertType>(this.rootNode);
    const normalizeOption = normalizeInsertOptions(rootSource);
    if (returnAbnormalParameters(normalizeOption)) {
      return rootSource;
    }
    return normalizeOption.data ?? rootSource;
  }

  async end() {
    const options: InsertType = this.assembleOptions().normalizeOptions();
    const result = await this.api.insert(options);
    return result;
  }
}

export default InsertChain;
