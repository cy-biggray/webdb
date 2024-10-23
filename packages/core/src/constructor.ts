import { version } from '.';

import { checkPlugin, checkStore } from './help';
import { UseModel } from './common/enum';
import { DB, AbstractDatabaseOptional, DataBase } from '@dswda/types';
import { CommonConfig } from './common/config';
import { warn } from './warning';
import { DefaultDatabase } from './builtInStore';
import {
  checkMiddle,
  Compose,
  getLength,
  MiddleConfig,
  promiseResolve
} from '@dswda/shared';

export type ColumnMeta = {
  name: string;
  unique: boolean;
};

export type Store = {
  name: string;
  instance: AbstractDatabaseOptional; // 一个对象方法的集合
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

export interface DatabaseConfig {
  model?: UseModel;
  errHandler?: (info: any, activeStore: DB, ...args: any) => void;
  warnHandler?: (info: any, activeStore: DB, ...args: any) => void;
  storeType?: string;
  catchCount: number;
}

export interface DatabaseContext {
  config: DatabaseConfig;
  middles: Array<MiddleConfig>;
  plugins: Map<string, DatabasePlugin>;
  stores: Map<string, Store>;
  middleware?: Compose;
}

export interface APP<S = AbstractDatabaseOptional | undefined> {
  version: string;
  config: DatabaseConfig;
  // _dbConstructor: DataBase;
  model: UseModel;
  storeType: DefaultDatabase;
  _context: DatabaseContext;
  use: (plugin: DatabasePlugin) => APP;
  useStore: (store: Store) => APP;
  addMiddle: (middle: MiddleConfig) => APP;
  setStore: (storeName: string) => APP;
  storeKeys?: Array<string>;
  exec: (dBase: DataBase) => Promise<any>;
  start: () => S;
}

export function createContext(): DatabaseContext {
  return {
    config: CommonConfig.config,
    middles: [],
    plugins: new Map(),
    stores: new Map()
  };
}

export function createAPP() {
  const context = createContext();
  const app: APP = {
    version,
    config: Object.assign(
      Object.create(null),
      context.config,
      CommonConfig.config
    ),
    // _dbConstructor: dBase,
    exec: () => promiseResolve(undefined),
    start: () => undefined,
    get model(): UseModel {
      return this.config.model!;
    },
    get storeType(): DefaultDatabase {
      return this.config.storeType!;
    },
    _context: context,
    use(plugin: DatabasePlugin) {
      if (!checkPlugin(plugin)) return this;
      if (plugin.type === PluginType.OPERATION) {
        context.plugins.set(plugin.name, plugin);
      }
      return this;
    },
    useStore(store: Store) {
      if (!checkStore(store)) {
        __DEV__ && warn('store plugin 缺少name或者instance');
        return this;
      }
      context.stores.set(store.name, store);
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
      this.config.storeType = storeName;
      return this;
    }
  };
  return app;
}
