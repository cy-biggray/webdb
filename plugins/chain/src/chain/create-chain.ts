import ChainStore from '../chain-store';

import { DataBase, API } from '@dswda/types';
import { StoreInfo } from '@dswda/shared';
import {
  AUTO,
  createRoot,
  PRIMARY,
  STORE,
  TABLE,
  TABLE_FIELD,
  VERSION
} from '../material';
import { Node, readNodeSource } from '../material/Node';

const createMethods = [
  VERSION,
  TABLE,
  STORE,
  AUTO,
  PRIMARY,
  TABLE_FIELD
] as const;

interface CreateChain {
  version(v: number): this;
  store(info: StoreInfo): this;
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
    return readNodeSource<DataBase>(this.rootNode);
  }

  async end() {
    const options: DataBase = this.assembleOptions().normalizeOptions();
    const result = await this.api.createDB(options);
    return result;
  }
}
export default CreateChain;
