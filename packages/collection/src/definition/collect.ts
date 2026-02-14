import { promise, promiseAll } from '@dswda/shared';
import DataManager from '../dataManager';
import { IDBValidKey } from './store';

export function storeList(db?: IDBDatabase | null): Array<string> {
  const list: Array<string> = [];
  const container = storeContainer(db);
  for (let i = 0; i < container.length; i++) {
    const item: string | null = container.item(i);
    if (!item) {
      continue;
    }
    list.push(item);
  }
  return list;
}

export function storeContainer(db?: IDBDatabase | null): DOMStringList {
  return (db || DataManager.db)!.objectStoreNames;
}

export function getStore(name: string, db?: IDBDatabase | null): boolean {
  return storeContainer(db).contains(name);
}

export function putStore(store: IDBObjectStore, key: string, value: unknown) {
  store.add(value, key);
}

export function addStore(store: IDBObjectStore, meta: Record<string, unknown>) {
  return promise<IDBValidKey>((res, rej) => {
    const result = store.add(meta) as IDBRequest<IDBValidKey>;
    result.onsuccess = function (event) {
      res((event.target as IDBRequest<IDBValidKey>).result);
    };
    result.onerror = function () {
      rej();
    };
  });
}

export function addStoreList(
  store: IDBObjectStore,
  list: Array<Record<string, unknown>>
): Promise<Array<IDBValidKey>> {
  const pList: Array<Promise<IDBValidKey>> = [];
  list.forEach(storeMeta => {
    pList.push(addStore(store, storeMeta));
  });
  return promiseAll(pList);
}

export function dbVersion(db?: IDBDatabase | null) {
  const activeDb = db || DataManager.db;
  if (!activeDb) {
    return false;
  }
  return activeDb.version;
}

// 清除store和索引
export function clear(store: IDBObjectStore): IDBRequest {
  return store.clear();
}

export const storeCount = (store: IDBObjectStore): IDBRequest => {
  return store.count();
};
