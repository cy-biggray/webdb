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
import { Node, readNodeSource } from '../material/Node';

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
] as const;

interface DeleteChain {
  where(table: string): this;
  eq(field: string, value: unknown): this;
  above(field: string, value: unknown): this;
  aboveOrEq(field: string, value: unknown): this;
  below(field: string, value: unknown): this;
  belowOrEq(field: string, value: unknown): this;
  like(field: string, value: unknown): this;
  between(left: unknown, right: unknown): this;
  and(field: string, value: unknown): this;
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
    const rootSource = readNodeSource<DeleteType>(this.rootNode);
    const normalizeOption = normalizeDeleteOptions(rootSource);
    if (returnAbnormalParameters(normalizeOption)) {
      return rootSource;
    }
    return normalizeOption.data ?? rootSource;
  }

  async end() {
    const options: DeleteType = this.assembleOptions().normalizeOptions();
    const result = await this.api.del(options);
    return result;
  }
}
export default DeleteChain;
