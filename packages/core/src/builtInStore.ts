import Indexdb from '@dswda/collection';
import LocalDB from '@dswda/localdb';
import { storeType } from '@dswda/shared';
import { AbstractDB, BuiltInStore } from '@dswda/types';
import { APP } from '.';

export type DefaultDatabase = 'indexeddb' | 'localdb' | string;

export const builtInStoreSource = {
  [BuiltInStore.INDEXED_DB]: Indexdb,
  [BuiltInStore.LOCAL_DB]: LocalDB
};

// store: Object | class instance
export const builtInStore: Array<AbstractDB> = [Indexdb, LocalDB];

export const registerBuiltInStore = (app: APP) => {
  if (app.config.builtInStore) {
    storeType.loadBuiltInStore(builtInStoreSource);
  }
};
