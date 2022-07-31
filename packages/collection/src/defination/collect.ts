import { db } from '..';

export function closeDB() {
  db.close();
}
export function delDB(dbName: string) {
  db.deleteObjectStore(dbName);
}
export const dbName = () => {
  return db.name;
};
export function storeList(): Array<unknown> {
  const list = [];
  const container = storeContainer();
  for (let i = 0; i < container.length; i++) {
    list.push(container.item(i));
  }
  return list;
}
export function storeContainer(): DOMStringList {
  return db.objectStoreNames;
}
export function getStore(name: string): boolean {
  return storeContainer().contains(name);
}

export function dbVersion() {
  return db.version;
}

// 清除store和索引
export function clear(store: IDBObjectStore): IDBRequest {
  return store.clear();
}
export const storeCount = (store: IDBObjectStore): IDBRequest => {
  return store.count();
};
