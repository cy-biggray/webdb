export function getStoreByCursor(cursor: IDBCursorWithValue) {
  if (!cursor) return '';
  const source = cursor.source;
  if (source instanceof IDBObjectStore) {
    return source;
  }
  if (source instanceof IDBIndex) {
    return source.objectStore;
  }
  return '';
}

export function getStoreNameByCursor(cursor: IDBCursorWithValue) {
  if (!cursor) return '';
  const store = getStoreByCursor(cursor);
  if (!store) return '';
  return store.name ?? '';
}
