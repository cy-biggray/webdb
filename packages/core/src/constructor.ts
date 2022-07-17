import { version } from '.';
import { warn } from './warning';
import { validMiddle, validPlugin } from './help';

// 使用模式
export enum useModel {
  WORKER = 1,
  NOMAL = 2,
  AUTO = 3
}

export interface IColumnOption {
  primaryKey?: boolean;
  autoIncrement?: boolean;
  unique?: boolean;
  notNull?: boolean;
  dataType?: string;
  default?: any;
  multiEntry?: boolean;
  enableSearch?: boolean;
  keyPath?: string[];
}
export interface TColumns {
  [columnName: string]: IColumnOption;
}
export interface Table {
  name: string;
  columns: Record<string, TColumns>;
}
export interface DataBase {
  name: string; // db name
  tables: Array<Table>;
  version?: number;
}

// 插件类型  DB:存储类型 OPERATION:操作方法
export enum PluginType {
  OPERATION = 1,
  DB = 2
}
export type PluginObj = {
  type: PluginType;
  name: string;
  instance: () => any;
};
export type DbPlugin = PluginObj;
// todo...context类型
export type Middle = (context: any) => any;
export interface DbConfig {
  model: useModel; //
}

// todo... db应该是一个上下文
export interface DbContext {
  config: Record<string, DbConfig>;
  middles: Array<Middle>;
  plugins: Map<string, DbPlugin>;
  operationPlugins: Map<string, DbPlugin>;
  DBPlugins: Map<string, DbPlugin>;
  db: any;
}

export function createContext(): DbContext {
  return {
    config: {},
    middles: [],
    plugins: new Map(),
    db: undefined,
    operationPlugins: new Map(),
    DBPlugins: new Map()
  };
}
export function createDbApi(dBase: DataBase) {
  return function createDb() {
    const context = createContext();
    const db: any = (context.db = {
      version,
      _db: dBase,
      get config() {
        return context.config;
      },
      set config(v) {
        if (__DEV__) {
          // todo... 添加i18n
          warn('不能去修改config对象');
        }
      },
      _context: context,
      use(plugin: PluginObj) {
        if (!validPlugin(plugin)) return this;
        if (plugin.type === PluginType.OPERATION) {
          context.operationPlugins.set(plugin.name, plugin);
        }
        return this;
      },
      applyMiddle(middle: Middle) {
        if (!validMiddle(middle)) return this;
        const isExistMiddle = context.middles.filter(
          middle => middle.name === middle?.name
        );
        if (isExistMiddle) __DEV__ && warn(`middle ${middle.name || ''} exist `);
        context.middles.push(middle);
        return this;
      }
    });
    return db;
  };
}
