import { globalthis } from './globalthis';
const indexedDB: IDBFactory | undefined =
  globalthis.indexedDB ||
  globalthis.mozIndexedDB ||
  globalthis.webkitIndexedDB ||
  globalthis.msIndexedDB;

const transaction =
  globalthis.IDBTransaction ||
  globalthis.webkitIDBTransaction ||
  globalthis.msIDBTransaction;
if (transaction) {
  globalthis.IDBTransaction = transaction;
}

const keyRange =
  globalthis.IDBKeyRange ||
  globalthis.webkitIDBKeyRange ||
  globalthis.msIDBKeyRange;
if (keyRange) {
  globalthis.IDBKeyRange = keyRange;
}

export { indexedDB, transaction, keyRange };
