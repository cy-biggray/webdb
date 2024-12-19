import { isObject } from '@dswda/shared';
import { DbManager } from './DbManager';
import { collectionMethodNames } from '@dswda/types';
class chainStore {
  protected store: Map<unknown, any> = new Map();
  protected fullRangeOfParameters: Array<Record<string, any>> = [];
  protected shorthands: Array<unknown> = [];
  db: DbManager | null = null;
  constructor(db?: DbManager) {
    if (db) {
      this.db = db;
    }
  }

  clean() {
    this.store = new Map();
  }

  mergeOptions<T>(option: T): T {
    if (!this.fullRangeOfParameters.length) return option;
    return Object.assign(
      {},
      ...this.fullRangeOfParameters.filter(config => isObject(config)),
      option
    );
  }

  exec<T extends number>(method: collectionMethodNames, options: T) {
    let db = null;
    if (!this.db || !(db = this.db.db)) return null;
    // todo... db.method和method不一定对的上。还没有映射关系
    if (!db.existMethod(method)) return null;
    return db[method](db, options);
  }

  //  finaly param
  view() {
    // cover
  }

  config(option: object) {
    this.fullRangeOfParameters.push(option);
    return this;
  }

  extend<T>(methods: Array<T>) {
    this.shorthands = methods;
    methods.forEach(method => {
      // @ts-ignore
      this[method] = (value: any) => this.set<T>(method, value);
    });
  }

  set<T>(key: T, value: any) {
    this.store.set(key, value);
    return this;
  }
}

export default chainStore;
