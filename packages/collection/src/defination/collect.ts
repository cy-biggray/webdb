import { promise, promiseAll } from '@webdb/shared';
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
  console.log('lxh----db', db);
  return db.objectStoreNames;
}
export function getStore(name: string): boolean {
  return storeContainer().contains(name);
}
export function putStore(store: IDBObjectStore, key: string, value: any) {
  store.add(value, key);
}
export function addStore(store: IDBObjectStore, meta: object) {
  return promise((res, rej) => {
    const result = store.add(meta);
    result.onsuccess = function (event) {
      res!((event.target! as any).result);
    };
    result.onerror = function (event) {
      rej!();
    };
  });
}
export function addStoreList(
  store: IDBObjectStore,
  list: Array<object>
): Promise<any> {
  const pList: Array<Promise<any>> = [];
  list.forEach(storeMeta => {
    pList.push(addStore(store, storeMeta));
  });
  return promiseAll(pList);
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
