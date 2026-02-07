class DataManager {
  db: IDBDatabase | null = null;
  transaction: IDBTransaction | null = null;
  dbs: Array<IDBDatabase> = [];

  setDB(db: IDBDatabase) {
    this.db = db;
    return db;
  }

  activeDB() {
    return this.db;
  }

  dbVersion() {
    return this.db?.version || -1;
  }

  pushDB(db: IDBDatabase) {
    return this.dbs.push(db);
  }

  putDB(): IDBDatabase | undefined {
    return this.dbs.pop();
  }

  switchDB(db?: IDBDatabase) {
    if (!db) {
      this.dbs.length && (this.db = this.putDB()!);
      return this.db;
    }
    this.pushDB(this.db!);
    this.db = db;
    return db;
  }

  setTransaction(transaction: IDBTransaction) {
    this.transaction = transaction;
  }

  hasDB() {
    return !!this.db;
  }

  closeDB() {
    if (!this.db) {
      return false;
    }
    return this.db.close();
  }

  delStore(dbName: string) {
    if (!this.db) {
      return false;
    }
    return this.db.deleteObjectStore(dbName);
  }

  dbName() {
    if (!this.db) {
      return '';
    }
    return this.db.name;
  }
}

let active: DataManager | null = null;

function create() {
  if (!active) {
    active = new DataManager();
  }
  return active;
}

export { DataManager };

export default create();
