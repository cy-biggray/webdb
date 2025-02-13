import ChainStore from '../chain-store';

import { DataBase, API, RSA } from '@dswda/types';
import {
  AUTO,
  createRoot,
  PRIMARY,
  STORE,
  TABLE,
  TABLE_FIELD,
  VERSION
} from '../material';
import { Node } from '../material/Node';

const createMethods = [VERSION, TABLE, STORE, AUTO, PRIMARY, TABLE_FIELD];

interface CreateChain {
  version(v: number): this;
  store(info: RSA): this;
  table(name: string, define?: string): this;
  tableField(fieldName: string, unique?: boolean): this;
  auto(): this;
  primary(field: string): this;
}

class CreateChain extends ChainStore {
  rootNode: Node;
  constructor(public api: API, databaseName: string) {
    const rootNode = new Node(createRoot(databaseName));
    super(rootNode);
    this.rootNode = rootNode;
    this.extend(createMethods);
  }

  normalizeOptions(): DataBase {
    return this.rootNode.source;
  }

  async end() {
    const options: DataBase = this.assembleOptions().normalizeOptions();
    const result = await this.api.createDB(options);
    return result;
  }
}
export default CreateChain;
