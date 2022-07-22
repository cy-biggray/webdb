import { globalthis } from './globalthis';
const indexedDB: IDBFactory =
  globalthis.indexedDB ||
  ((globalthis as any).mozIndexedDB as any) ||
  (globalthis as any).webkitIndexedDB ||
  (globalthis as any).msIndexedDB;

const transaction: IDBTransaction = (globalthis.IDBTransaction =
  globalthis.IDBTransaction ||
  globalthis.webkitIDBTransaction ||
  globalthis.msIDBTransaction);

const keyRange: IDBKeyRange = (globalthis.IDBKeyRange =
  globalthis.IDBKeyRange ||
  globalthis.webkitIDBKeyRange ||
  globalthis.msIDBKeyRange);

export { indexedDB, transaction, keyRange };
