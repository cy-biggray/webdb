import { promise } from '@webdb/shared';

export function deleteAll(store: IDBObjectStore) {
  return promise((res, rej) => {
    const objectStoreRequest = store.clear();
    objectStoreRequest.onsuccess = function () {
      console.log('lxh---clear:::success', objectStoreRequest);
      res!(objectStoreRequest.result);
    };
    objectStoreRequest.onerror = function (event) {
      console.log('lxh---clear:::onerror', event);
      rej!(event.target);
    };
  });
}
