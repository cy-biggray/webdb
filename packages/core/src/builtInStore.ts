import * as Indexdb from '@webdb/collection';
import { storeCollection, storeCollectionKeys } from '.';
import { arrayIsExistItem } from '@webdb/shared';

export const DEFAULT_STORE = 'indexdb';

// 如果注册的db是一个class，那么这儿应该就是一个class的实例
export const initIndexDb = function () {
  return {
    name: DEFAULT_STORE,
    instance: Indexdb
  };
};

export const buildInArr = [initIndexDb()];

export const registerBuiltInStore = () => {
  buildInArr.forEach(store => {
    const { name } = store;
    if (name && !arrayIsExistItem(storeCollectionKeys, name)) {
      storeCollectionKeys.push(name);
      storeCollection.set(name, store.instance);
    }
  });
};
