import * as Indexdb from '@dswda/collection';
import LocalDB from '@dswda/localdb';
import { storeCollection, storeCollectionKeys } from '.';
import { arrayIsExistItem, indexedDB } from '@dswda/shared';

export type DefaultDatabase = 'indexeddb' | 'localdb' | string;
export let DefaultStore: DefaultDatabase = 'indexeddb';
// 如果注册的db是一个class，那么这儿应该就是一个class的实例
const initIndexDb = function () {
  return {
    name: Indexdb.name,
    instance: Indexdb
  };
};
const localDb = function () {
  return {
    name: localDb.name,
    instance: new LocalDB()
  };
};
export const buildInArr: Array<any> = [localDb()];

if (indexedDB) {
  buildInArr.push(initIndexDb());
} else {
  DefaultStore = 'localdb';
}
export const registerBuiltInStore = () => {
  buildInArr.forEach(store => {
    const { name } = store;
    if (name && !arrayIsExistItem(storeCollectionKeys, name)) {
      storeCollectionKeys.push(name);
      storeCollection.set(name, store.instance);
    }
  });
};
