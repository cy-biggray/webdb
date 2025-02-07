import ChainStore from '../chain-store';
import { ExtractAllKey, AlterTable } from '@dswda/types';
import { DswdaChain } from '..';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';
import { alterRoot } from '../material';
import { Node } from '../material/Node';

export type AlterChainMethod = ExtractAllKey<AlterTable>;
const alterMethods: Array<AlterChainMethod> = ['name', 'actions'];

class AlterChain extends ChainStore {
  core: DswdaChain;
  rootNode: Node;
  constructor(core: DswdaChain, tablename: string) {
    const rootNode = new Node(alterRoot(tablename));
    super(rootNode);
    this.rootNode = rootNode;
    this.core = core;
    this.extend(alterMethods);
  }

  normalizeOptions(): AlterTable {
    return this.rootNode.source;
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
    const options: AlterTable = this.assembleOptions().normalizeOptions();
    const result = await this.core.dbManager.db!.alterTable(options);
    return result;
  }
}
export default AlterChain;
