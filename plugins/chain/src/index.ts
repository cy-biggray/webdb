import { Constructor } from '@dswda/core';

import { createProxy } from './proxy';
import ChainStore from './chain-store';
import SelectChain from './chain/select-chain';
import InsertChain from './chain/insert-chain';
import UpdateChain from './chain/update-chain';
import DeleteChain from './chain/delete-chain';
import { hasOwn, objectIterator } from '@dswda/shared';
import { API, DataBase } from '@dswda/types';
import CreateChain from './chain/create-chain';
import AlterChain from './chain/alter-chain';

export type ChainMethod = Record<string, Constructor>;
export const startMethod: ChainMethod = {
  select: SelectChain,
  insert: InsertChain,
  update: UpdateChain,
  del: DeleteChain,
  create: CreateChain,
  alter: AlterChain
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

export type ConnectorMethods = 'select' | 'insert' | 'update' | 'del';
interface DswdaChain extends Omit<API, ConnectorMethods> {
  select(table: string): SelectChain;
  insert(table: string): InsertChain;
  update(table: string): UpdateChain;
  del(table: string): DeleteChain;
  create(table: string): CreateChain;
}
class DswdaChain {
  initialValue: any;
  public plugins: ChainPlugin = [];
  api: API;
  constructor(api: API) {
    this.api = api;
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
        return new ChainApi(this.api, ...args);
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

  open(dbName: string) {
    const options: DataBase = {
      dname: dbName
    };
    return this.api.initDB(options);
  }
}
const proxy = createProxy(DswdaChain);
export default proxy;

export * from './proxy';

export { DswdaChain, ChainStore };
