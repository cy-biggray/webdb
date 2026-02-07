import { promise, promiseAll } from '@dswda/shared';
import DataManager from '../dataManager';

export function storeList(): Array<string> {
  const list: Array<string> = [];
  const container = storeContainer();
  for (let i = 0; i < container.length; i++) {
    const item: string | null = container.item(i);
    if (!item) {
      continue;
    }
    list.push(item);
  }
  return list;
}

export function storeContainer(): DOMStringList {
  return DataManager.db!.objectStoreNames;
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
      res((event.target! as any).result);
    };
    result.onerror = function () {
      rej();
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
  if (!DataManager.hasDB()) {
    return false;
  }
  return DataManager.db!.version;
}

// 清除store和索引
export function clear(store: IDBObjectStore): IDBRequest {
  return store.clear();
}

export const storeCount = (store: IDBObjectStore): IDBRequest => {
  return store.count();
};
