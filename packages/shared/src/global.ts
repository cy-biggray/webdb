import { globalthis } from './globalthis';
const indexedDB =
  globalthis.indexedDB ||
  ((globalthis as any).mozIndexedDB as any) ||
  (globalthis as any).webkitIndexedDB ||
  (globalthis as any).msIndexedDB;

const IDBTransaction = (globalthis.IDBTransaction =
  globalthis.IDBTransaction ||
  globalthis.webkitIDBTransaction ||
  globalthis.msIDBTransaction);

const IDBKeyRange = (globalthis.IDBKeyRange =
  globalthis.IDBKeyRange ||
  globalthis.webkitIDBKeyRange ||
  globalthis.msIDBKeyRange);

export { indexedDB, IDBTransaction, IDBKeyRange };
