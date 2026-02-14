import ChainStore from '../chain-store';
import { AlterTable, AlterTableField, AlterTableType, API } from '@dswda/types';

import {
  ACTION,
  ACTIONS,
  alterRoot,
  AUTO,
  PRIMARY,
  TABLE,
  TABLE_FIELD
} from '../material';
import { Node, readNodeSource } from '../material/Node';

const alterMethods = [
  ACTION,
  ACTIONS,
  TABLE,
  AUTO,
  PRIMARY,
  TABLE_FIELD
] as const;

interface AlterChain {
  action(action: AlterTableType): this;
  actions(actions: Array<AlterTableField>): this;
  table(name: string, define?: string): this;
  tableField(fieldName: string, unique?: boolean): this;
  auto(): this;
  primary(field: string): this;
}

class AlterChain extends ChainStore {
  rootNode: Node;
  constructor(public api: API, tablename: string) {
    const rootNode = new Node(alterRoot(tablename));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(alterMethods);
  }

  normalizeOptions(): AlterTable {
    return readNodeSource<AlterTable>(this.rootNode);
  }

  async end() {
    const options: AlterTable = this.assembleOptions().normalizeOptions();
    const result = await this.api.alterTable(options);
    return result;
  }
}
export default AlterChain;
