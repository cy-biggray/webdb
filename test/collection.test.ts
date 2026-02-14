import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResultCode } from '../packages/types/src';
import {
  expectBasicCrudBehavior,
  expectBasicWhereBehavior
} from './storage-behavior';

async function openIndexedDb(
  name: string,
  upgrade?: (db: IDBDatabase) => void
): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.onupgradeneeded = () => {
      if (upgrade) {
        upgrade(request.result);
      }
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

async function completeTransaction(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

function installNavigatorMock() {
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      storage: {
        estimate: () => Promise.resolve({ usage: 1024, quota: 2048 })
      }
    }
  });
}

async function createCollection() {
  vi.resetModules();
  installNavigatorMock();
  await import('fake-indexeddb/auto');
  const { Collection } = await import('../packages/collection/src');

  return new Collection();
}

describe('collection store', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes an IndexedDB database and runs basic CRUD operations', async () => {
    await expectBasicCrudBehavior(createCollection, {
      dbName: `collection_unit_${Date.now()}`,
      usersTable: [
        {
          name: 'users',
          primaryKey: 'id',
          fields: [{ name: 'id' }, { name: 'name' }, { name: 'age' }]
        }
      ]
    });
  });

  it('reports mocked IndexedDB storage capacity', async () => {
    const db = await createCollection();

    await expect(db.useSize()).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ unit: 'MB', value: 1 }]
    });
    await expect(db.residueSize()).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ unit: 'MB', value: 1 }]
    });
  });

  it('filters rows with basic where conditions', async () => {
    await expectBasicWhereBehavior(createCollection, {
      dbName: `collection_where_${Date.now()}`,
      usersTable: [
        {
          name: 'users',
          primaryKey: 'id',
          fields: [
            { name: 'id' },
            { name: 'name' },
            { name: 'age' },
            { name: 'status' },
            { name: 'score' }
          ]
        }
      ]
    });
  });

  it('iterates all matching index cursor values', async () => {
    vi.resetModules();
    installNavigatorMock();
    await import('fake-indexeddb/auto');
    const { indexOpenCursor } = await import(
      '../packages/collection/src/definition/indexes'
    );

    const dbName = `collection_index_cursor_${Date.now()}`;
    const db = await openIndexedDb(dbName, database => {
      const store = database.createObjectStore('users', { keyPath: 'id' });
      store.createIndex('age', 'age');
    });

    const writeTx = db.transaction('users', 'readwrite');
    const writeStore = writeTx.objectStore('users');
    writeStore.put({ id: 1, name: 'Ada', age: 18 });
    writeStore.put({ id: 2, name: 'Bob', age: 25 });
    writeStore.put({ id: 3, name: 'Cara', age: 30 });
    await completeTransaction(writeTx);

    const readTx = db.transaction('users', 'readonly');
    const ageIndex = readTx.objectStore('users').index('age');
    const result = await indexOpenCursor.call<{ id: number; age: number }>(
      ageIndex,
      value => value.age >= 25
    );

    expect(result).toEqual([
      { id: 2, name: 'Bob', age: 25 },
      { id: 3, name: 'Cara', age: 30 }
    ]);
  });

  it('projects selected fields from collection query rows', async () => {
    vi.resetModules();
    const { processFields } = await import(
      '../packages/collection/src/operation/datascraps'
    );

    expect(
      processFields(
        [{ id: 1, name: 'Ada', age: 18 }],
        ['id', { name: 'name', as: 'nickname' }]
      )
    ).toEqual([{ id: 1, nickname: 'Ada' }]);
  });
});
