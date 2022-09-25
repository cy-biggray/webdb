import { version } from '.';
import { warn } from './warning';
import { validateMiddle, validatePlugin, validateStore } from './help';
import { UseModel } from './enum';
import { DEFAULT_STORE } from './builtInStore';

export type FIELD_TYPE =
  | 'STRING'
  | 'NUMBER'
  | 'CHAR'
  | 'VARCHAR'
  | 'TEXT'
  | 'INT'
  | 'SMALLINT'
  | 'BIGINT'
  | 'FLOAT'
  | 'DOUBLR'
  | 'DATE'
  | 'DATETIME';

export enum FIELD_TYPE_ENUM {
  'string' = 'STRING',
  'number' = 'NUMBER',
  'char' = 'CHAR',
  'varchar' = 'VARCHAR',
  'text' = 'TEXT',
  'int' = 'INT',
  'smallint' = 'SMALLINT',
  'bigint' = 'BIGINT',
  'float' = 'FLOAT',
  'double' = 'DOUBLE',
  'date' = 'DATE',
  'datetime' = 'DATETIME'
}

export type Field = {
  name: string;
  unique?: boolean;
  type: FIELD_TYPE;
};
export interface FieldMeta {
  name: string;
  primaryKey?: boolean;
  autoIncrement?: boolean;
  auto?: boolean; // 和autoIncrement一样
  unique?: boolean;
  type?: FIELD_TYPE;

  notNull?: boolean;
  dataType?: string;
  default?: any;
  multiEntry?: boolean;
  enableSearch?: boolean;
  keyPath?: string[];
}

export type ColumnMeta = {
  name: string;
  unique: boolean;
};
export interface Table {
  name: string;
  fields?: Array<FieldMeta>;
  primaryKey?: string;
  auto?: boolean; // 主键是否自动递增
}

export type StoreMeta = {
  name: string;
  instance: object; // 一个class实例或者是一个对象方法的集合
};
export interface DataBase {
  dname: string; // db name
  tables?: Array<Table>;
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
  model?: UseModel;
  errhandle?: () => void;
  warnHandle?: () => void;
  storeType?: string;
}

// todo... db应该是一个上下文
export interface DbContext {
  config: DbConfig;
  middles: Array<Middle>;
  plugins: Map<string, DbPlugin>;
  operationPlugins: Map<string, DbPlugin>;
  storePlugins: Map<string, StoreMeta>;
  db: Record<string, any>;
}

export function createContext(): DbContext {
  return {
    config: {
      model: UseModel.NORMAL,
      storeType: DEFAULT_STORE
    },
    middles: [],
    plugins: new Map(),
    db: {},
    operationPlugins: new Map(),
    storePlugins: new Map()
  };
}

export function createDBAPP(dBase: DataBase) {
  const context = createContext();
  const db: Record<string, any> = (context.db = {
    version,
    config: Object.create(context.config),
    _dbConstructor: dBase,
    get model() {
      return this.config.model! || UseModel.WORKER;
    },
    get storeType() {
      return this.config.storeType;
    },
    _context: context,
    use(plugin: PluginObj) {
      if (!validatePlugin(plugin)) return this;
      if (plugin.type === PluginType.OPERATION) {
        context.operationPlugins.set(plugin.name, plugin);
      }
      return this;
    },
    useStore(store: StoreMeta) {
      if (!validateStore(store)) {
        __DEV__ && warn('store plugin 缺少name或者instance');
        return this;
      }
      context.storePlugins.set(store.name, store);
    },
    applyMiddle(middle: Middle) {
      if (!validateMiddle(middle)) return this;
      const isExistMiddle = context.middles.filter(
        middle => middle.name === middle?.name
      );
      if (isExistMiddle) __DEV__ && warn(`middle ${middle.name || ''} exist `);
      context.middles.push(middle);
      return this;
    },
    // 切换store源
    switchOrigin() {
      console.log('lxh---switch db type');
    }
  });
  return db;
  // };
}
