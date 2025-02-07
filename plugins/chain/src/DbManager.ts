import { collectionMethod, AbstractDatabaseOptional, API } from '@dswda/types';
export class DbManager {
  private control: API | undefined;
  private instance: AbstractDatabaseOptional | undefined;
  set(app: API) {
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
    this.instance = this.control;
  }

  get db() {
    return this.instance;
  }

  has(method: collectionMethod) {
    if (!method || !this.db) return false;
    return !!this.db[method];
  }
}
