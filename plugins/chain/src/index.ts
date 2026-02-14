import { Constructor } from '@dswda/core';

import { createProxy } from './proxy';
import ChainStore from './chain-store';
import SelectChain from './chain/select-chain';
import InsertChain from './chain/insert-chain';
import UpdateChain from './chain/update-chain';
import DeleteChain from './chain/delete-chain';
import { hasOwn } from '@dswda/shared';
import { API, DataBase } from '@dswda/types';
import CreateChain from './chain/create-chain';
import { ChainConstructorArgs, ChainPlugin, startMethod } from './registry';

/** @public */
export type ConnectorMethods = 'select' | 'insert' | 'update' | 'del';

/** @public */
interface DswdaChain extends Omit<API, ConnectorMethods> {
  select(table: string): SelectChain;
  insert(table: string): InsertChain;
  update(table: string): UpdateChain;
  del(table: string): DeleteChain;
  create(table: string): CreateChain;
}

type MethodChainConstructor = Constructor<
  unknown,
  [api: API, ...args: ChainConstructorArgs]
>;

/** @public */
class DswdaChain {
  initialValue: unknown;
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

  loadMethodChain(method: string, ChainApi: MethodChainConstructor) {
    Object.defineProperty(this, method, {
      // 重写方法的参数由 interface 中定义。根据组合的方法定义。
      value: (...args: ChainConstructorArgs) => {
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
/** @public */
const proxy = createProxy(DswdaChain);
export default proxy;

export * from './proxy';
export * from './registry';

export { DswdaChain, ChainStore };
