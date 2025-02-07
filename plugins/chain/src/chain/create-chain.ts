import ChainStore from '../chain-store';
import { ExtractAllKey, AlterTable, DataBase } from '@dswda/types';
import { DswdaChain } from '..';

import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';
import { createRoot } from '../material';
import { Node } from '../material/Node';

export type AlterChainMethod = ExtractAllKey<AlterTable>;
const createMethods: Array<AlterChainMethod> = ['name', 'actions'];

class CreateChain extends ChainStore {
  core: DswdaChain;
  rootNode: Node;
  constructor(core: DswdaChain, databaseName: string) {
    const rootNode = new Node(createRoot(databaseName));
    super(rootNode);
    this.rootNode = rootNode;
    this.core = core;
    this.extend(createMethods);
  }

  normalizeOptions(): DataBase {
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
    const options: DataBase = this.assembleOptions().normalizeOptions();
    const result = await this.core.dbManager.db!.createDB(options);
    return result;
  }
}
export default CreateChain;
