import { checkPlugin, checkStore } from './help';
import { AbstractDB, UseModel } from '@dswda/types';
import {
  Config,
  checkMiddle,
  Compose,
  getLength,
  Middle,
  MiddleConfig,
  StoreTypeConstructor,
  warnHandle
} from '@dswda/shared';
import { AppRuntime, createRuntime } from './runtime';

// 插件类型  DB:存储类型 OPERATION:操作方法
export enum PluginType {
  OPERATION = 1,
  DB = 2
}

export type DatabasePlugin = {
  type: PluginType;
  name: string;
  instance: () => unknown;
};

export type Constructor<
  T = unknown,
  TArgs extends unknown[] = unknown[]
> = new (...args: TArgs) => T;

export interface DatabaseContext {
  middles: Array<MiddleConfig>;
  plugins: Map<string, DatabasePlugin>;
  middleware: Compose | undefined;
}

export interface APP {
  version: string;
  config: Config;
  model: UseModel;
  storeType: StoreTypeConstructor;
  _runtime: AppRuntime;
  _context: DatabaseContext;
  use: (plugin: DatabasePlugin) => APP;
  useStore: (store: AbstractDB) => APP;
  addMiddle: (middle: MiddleConfig | Middle) => APP;
  setStore: (storeName: string) => boolean;
  storeKeys?: Array<string>;
}

export function createContext(): DatabaseContext {
  return {
    middles: [],
    plugins: new Map(),
    middleware: undefined
  };
}

export function createAPP() {
  const context = createContext();
  const appStoreType = new StoreTypeConstructor();
  const appConfig = new Config().bindStoreType(appStoreType);
  const app: APP = {
    version: __VERSION__,
    config: appConfig,
    storeType: appStoreType,
    _runtime: createRuntime(),
    get model(): UseModel {
      return this.config.model;
    },

    _context: context,
    use(plugin: DatabasePlugin) {
      if (!checkPlugin(plugin)) return this;
      if (plugin.type === PluginType.OPERATION) {
        context.plugins.set(plugin.name, plugin);
      }
      return this;
    },
    useStore(store: AbstractDB) {
      if (!checkStore(store)) {
        warnHandle('The store format is incorrect');
        return this;
      }
      this.storeType.set(store.name, store);
      return this;
    },
    addMiddle(middle: MiddleConfig | Middle) {
      const normalMiddle = checkMiddle(middle);
      if (!normalMiddle) return this;
      const isExistMiddle = context.middles.filter(
        middle => middle.name === normalMiddle.name
      );
      if (getLength(isExistMiddle))
        warnHandle(`middle ${normalMiddle.name || ''} exist `);
      context.middles.push(normalMiddle);
      return this;
    },
    setStore(storeName: string) {
      if (!this.storeType.has(storeName)) {
        warnHandle(`No store found,store name: ${storeName}`);
        return false;
      }
      this.storeType.setActive(storeName);
      return true;
    }
  };
  return app;
}
