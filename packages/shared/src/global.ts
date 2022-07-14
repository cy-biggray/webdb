const indexedDB =
  window.indexedDB ||
  ((window as any).mozIndexedDB as any) ||
  (window as any).webkitIndexedDB ||
  (window as any).msIndexedDB;
const IDBTransaction = (window.IDBTransaction =
  window.IDBTransaction ||
  (window as any).webkitIDBTransaction ||
  (window as any).msIDBTransaction);
const IDBKeyRange = (window.IDBKeyRange =
  window.IDBKeyRange ||
  (window as any).webkitIDBKeyRange ||
  (window as any).msIDBKeyRange);

export { indexedDB, IDBTransaction, IDBKeyRange };
