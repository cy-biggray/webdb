import { APP, Constructor } from '@dswda/core';

import { createProxy } from './proxy';
import ChainStore from './chain-store';
import selectChain from './chain/select-chain';
import InsertChain from './chain/insert-chain';
import UpdateChain from './chain/update-chain';
import DeleteChain from './chain/delete-chain';
import { DbManager } from './DbManager';
import { objectIterator } from '@dswda/shared';

export type SmallUple =
  | 'field'
  | 'fieldMeta'
  | 'JoinMeta'
  | 'whereUple'
  | 'whereMeta'
  | 'insertValue';

export type ChainMethod = Record<string, Constructor<object>>;
export const startMethod: ChainMethod = {
  select: selectChain,
  insert: InsertChain,
  update: UpdateChain,
  del: DeleteChain
};

export type ChainPlugin = Array<ChainMethod>;
objectIterator<ChainMethod>(startMethod);

export function updateStartMethods(plugins: ChainMethod) {
  for (const name in plugins) {
    const method = plugins[name];
    startMethod[name] = method;
  }
  objectIterator<ChainMethod>(startMethod);
}
class DswdaChain extends ChainStore {
  initialValue: any;
  public dbManager: DbManager = new DbManager();
  public plugins: ChainPlugin = [];
  constructor(app?: APP) {
    super();
    if (app) {
      this.dbManager.set(app).load();
    }
    this.store = new Map();
    this.initChainMethod();
  }

  initChainMethod() {
    for (const key in startMethod) {
      this.loadMethodChain(key, startMethod[key]);
    }
  }

  setInitialValue(initialValue: any) {
    this.initialValue = initialValue;
  }

  loadMethodChain(method: string, ChainApi: Constructor<object>) {
    Object.defineProperty(this, method, {
      get: () => {
        return new ChainApi(this.dbManager, method);
      },
      configurable: false,
      enumerable: true
    });
  }

  has(method: string) {
    return !!Object.prototype.hasOwnProperty.call(startMethod, method);
  }

  static hasExtendMethod(methodName: string) {
    return Object.prototype.hasOwnProperty.call(startMethod, methodName);
  }
}
const proxy = createProxy(DswdaChain);
export default proxy;

export * from './proxy';

export { DswdaChain, ChainStore };
