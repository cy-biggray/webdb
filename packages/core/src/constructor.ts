import { version } from '.';

import { checkPlugin, checkStore } from './help';
import {
  AbstractDatabaseOptional,
  AbstractDB,
  DataBase,
  UseModel
} from '@dswda/types';
import {
  config,
  Config,
  checkMiddle,
  Compose,
  getLength,
  MiddleConfig,
  promiseResolve,
  storeType,
  StoreTypeConstructor
} from '@dswda/shared';
import { warn } from './log';

export type ColumnMeta = {
  name: string;
  unique: boolean;
};

// 插件类型  DB:存储类型 OPERATION:操作方法
export enum PluginType {
  OPERATION = 1,
  DB = 2
}

export type DatabasePlugin = {
  type: PluginType;
  name: string;
  instance: () => any;
};

export interface extraReturn {
  has(method: string): boolean;
  [key: string]: any;
}

export interface ExtraObject extends extraReturn {
  use: (api: AbstractDatabaseOptional) => boolean;
  [key: string]: Function | any;
}
export type Constructor<T> = new (...args: any[]) => T;
export type ExtraFunction = Constructor<extraReturn>;
export type Extra = ExtraObject | ExtraFunction;

export interface DatabaseContext {
  middles: Array<MiddleConfig>;
  plugins: Map<string, DatabasePlugin>;
  stores: Map<string, AbstractDB>;
  middleware?: Compose;
}

export interface APP<S = AbstractDatabaseOptional | undefined> {
  version: string;
  config: Config;
  model: UseModel;
  storeType: StoreTypeConstructor;
  _context: DatabaseContext;
  use: (plugin: DatabasePlugin) => APP;
  useStore: (store: AbstractDB) => APP;
  addMiddle: (middle: MiddleConfig) => APP;
  setStore: (storeName: string) => boolean;
  storeKeys?: Array<string>;
  exec: (dBase: DataBase) => Promise<any>;
  start: () => S;
}

export function createContext(): DatabaseContext {
  return {
    middles: [],
    plugins: new Map(),
    stores: new Map()
  };
}

export function createAPP() {
  const context = createContext();
  const app: APP = {
    version,
    config: config,
    storeType: storeType,
    // _dbConstructor: dBase,
    exec: () => promiseResolve(undefined),
    start: () => undefined,
    get model(): UseModel {
      return this.config.model!;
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
        __DEV__ && warn('The store format is incorrect');
        return this;
      }
      this.storeType.set(store.name, store);
      return this;
    },
    addMiddle(middle: MiddleConfig) {
      const normalMiddle = checkMiddle(middle);
      if (!normalMiddle) return this;
      const isExistMiddle = context.middles.filter(
        middle => middle.name === (normalMiddle as MiddleConfig)?.name
      );
      if (getLength(isExistMiddle))
        __DEV__ && warn(`middle ${middle.name || ''} exist `);
      context.middles.push(normalMiddle as MiddleConfig);
      return this;
    },
    setStore(storeName: string) {
      if (this.storeType.has(storeName)) {
        warn(`No store found,store name: ${storeName}`);
        return false;
      }
      this.storeType.setActive(storeName);
      return true;
    }
  };
  return app;
}
