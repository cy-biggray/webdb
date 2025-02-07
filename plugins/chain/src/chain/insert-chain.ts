import { normalizeInsertOptions, returnAbnormalParameters } from '@dswda/core';
import { InsertType, RSA } from '@dswda/types';

import chainStore from '../chain-store';
import { DswdaChain } from '..';
import {
  isArray,
  isBaseType,
  isObject,
  isUnf,
  objToArray
} from '@dswda/shared';
import { insertRoot } from '../material';
import { Node } from '../material/Node';

const insertMethods = ['add', 'adds'];

interface InsertChain {
  add(value: RSA): this;
  adds(values: Array<RSA>): this;
}

class InsertChain extends chainStore {
  core: DswdaChain;
  rootNode: Node;
  constructor(core: DswdaChain, table: string) {
    const rootNode = new Node(insertRoot(table));
    super(rootNode);
    this.rootNode = rootNode;
    this.core = core;
    this.extend(insertMethods);
  }

  normalizeOptions(): InsertType {
    const normalizeOption = normalizeInsertOptions(this.rootNode.source);
    if (returnAbnormalParameters(normalizeOption)) {
      return this.rootNode.source;
    }
    return normalizeOption.data ?? this.rootNode.source;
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
    const options: InsertType = this.assembleOptions().normalizeOptions();
    const result = await this.core.dbManager.db!.insert(options);
    return result;
  }
}

export default InsertChain;
