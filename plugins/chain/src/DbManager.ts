import { APP } from '@dswda/core';
import { collectionMethodNames, AbstractDatabaseOptional } from '@dswda/types';
export class DbManager {
  private control: APP | undefined;
  private instance: AbstractDatabaseOptional | undefined;
  set(app: APP) {
    if (!app) {
      throw new Error('Place enter the correct instance', app);
    }
    this.control = app;
    return this;
  }

  setDB(db: AbstractDatabaseOptional) {
    this.instance = db;
  }

  load() {
    if (!this.control) return this;
    this.instance = this.control.start!();
  }

  get db() {
    return this.instance;
  }

  has(method: collectionMethodNames) {
    if (!method || !this.db) return false;
    return !!this.db[method];
  }
}
