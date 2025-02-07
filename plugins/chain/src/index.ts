import { Constructor } from '@dswda/core';

import { createProxy } from './proxy';
import ChainStore from './chain-store';
import SelectChain from './chain/select-chain';
import InsertChain from './chain/insert-chain';
import UpdateChain from './chain/update-chain';
import DeleteChain from './chain/delete-chain';
import { DbManager } from './DbManager';
import { hasOwn, objectIterator } from '@dswda/shared';
import { API } from '@dswda/types';
import CreateChain from './chain/create-chain';

export type ChainMethod = Record<string, Constructor>;
export const startMethod: ChainMethod = {
  select: SelectChain,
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

type ConnectorMethods = 'select' | 'insert' | 'update' | 'del';
interface DswdaChain extends Omit<API, ConnectorMethods> {
  select(table: string): SelectChain;
  insert(table: string): InsertChain;
  update(table: string): UpdateChain;
  del(table: string): DeleteChain;
  create(table: string): CreateChain;
}
class DswdaChain {
  initialValue: any;
  public dbManager: DbManager = new DbManager();
  public plugins: ChainPlugin = [];
  api: API | null = null;
  constructor(api?: API) {
    if (api) {
      // this.dbManager.set(api).load();
      this.api = api;
    }
    this.initChainMethod();
  }

  initChainMethod() {
    for (const key in startMethod) {
      this.loadMethodChain(key, startMethod[key]);
    }
  }

  loadMethodChain(method: string, ChainApi: Constructor) {
    Object.defineProperty(this, method, {
      // 重写方法的参数由 interface 中定义。根据组合的方法定义。
      value: (...args: Array<any>) => {
        return new ChainApi(this, ...args);
      },
      configurable: false,
      enumerable: true
    });
  }

  has(method: string) {
    return !!hasOwn(startMethod, method);
  }

  static hasExtendMethod(methodName: string) {
    return hasOwn(startMethod, methodName);
  }
}
const proxy = createProxy(DswdaChain);
export default proxy;

export * from './proxy';

export { DswdaChain, ChainStore };
