export type IndexedDBGlobal = typeof globalThis & {
  mozIndexedDB?: IDBFactory;
  webkitIndexedDB?: IDBFactory;
  msIndexedDB?: IDBFactory;
  webkitIDBTransaction?: typeof IDBTransaction;
  msIDBTransaction?: typeof IDBTransaction;
  webkitIDBKeyRange?: typeof IDBKeyRange;
  msIDBKeyRange?: typeof IDBKeyRange;
};

let _globalThis: IndexedDBGlobal | undefined;
export const globalthis = (() => {
  return (
    _globalThis ||
    (_globalThis =
      typeof globalThis !== 'undefined'
        ? globalThis
        : typeof self !== 'undefined'
        ? self
        : typeof window !== 'undefined'
        ? window
        : typeof global !== 'undefined'
        ? global
        : ({} as IndexedDBGlobal))
  );
})() as IndexedDBGlobal;
