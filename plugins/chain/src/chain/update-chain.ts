import { normalizeUpdateOptions, returnAbnormalParameters } from '@dswda/core';
import { API, SetMeta, UpdateType } from '@dswda/types';

import ChainStore from '../chain-store';

import { Node, readNodeSource } from '../material/Node';
import { SET, updateRoot, WHERE } from '../material';
import { whereMethods } from './select-chain';

const updateMethods = [SET, WHERE, ...whereMethods] as const;

interface UpdateChain {
  where(table: string): this;
  set(value: SetMeta): this;
  eq(field: string, value: unknown): this;
  above(field: string, value: unknown): this;
  aboveOrEq(field: string, value: unknown): this;
  below(field: string, value: unknown): this;
  belowOrEq(field: string, value: unknown): this;
  like(field: string, value: unknown): this;
  between(left: unknown, right: unknown): this;
  and(field: string, value: unknown): this;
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
    const rootSource = readNodeSource<UpdateType>(this.rootNode);
    const normalizeOption = normalizeUpdateOptions(rootSource);
    if (returnAbnormalParameters(normalizeOption)) {
      return rootSource;
    }
    return normalizeOption.data ?? rootSource;
  }

  async end() {
    const options: UpdateType = this.assembleOptions().normalizeOptions();
    const result = await this.api.update(options);
    return result;
  }
}

export default UpdateChain;
