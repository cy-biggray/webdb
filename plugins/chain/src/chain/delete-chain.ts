import ChainStore from '../chain-store';
import { API, DeleteType } from '@dswda/types';
import { normalizeDeleteOptions, returnAbnormalParameters } from '@dswda/core';

import {
  ABOVE,
  ABOVE_OR_EQ,
  AND,
  BELOW,
  BELOW_OR_EQ,
  BETWEEN,
  deleteRoot,
  EQ,
  LIKE,
  WHERE
} from '../material';
import { Node } from '../material/Node';

const deleteMethods = [
  WHERE,
  EQ,
  ABOVE,
  ABOVE_OR_EQ,
  BELOW,
  BELOW_OR_EQ,
  LIKE,
  BETWEEN,
  AND
];

interface DeleteChain {
  where(table: string): this;
  eq(field: string, value: any): this;
  above(field: string, value: any): this;
  aboveOrEq(field: string, value: any): this;
  below(field: string, value: any): this;
  belowOrEq(field: string, value: any): this;
  like(field: string, value: any): this;
  between(left: any, right: any): this;
  and(field: string, value: any): this;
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
