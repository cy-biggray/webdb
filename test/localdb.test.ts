import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResultCode, WhereField } from '../packages/types/src';
import type { StorageFactoryInterface } from '../packages/localdb/src/core/storage';

class MemoryStorage implements StorageFactoryInterface {
  private store = new Map<string, string>();

  get length() {
    return this.store.size;
  }

  clear(): Promise<void> {
    for (const key of this.store.keys()) {
      delete (this as Record<string, unknown>)[key];
    }
    this.store.clear();
    return Promise.resolve();
  }

  getItem(key: string): Promise<string | null> {
    return Promise.resolve(this.store.get(key) ?? null);
  }

  key(index: number): Promise<string | null> {
    return Promise.resolve(Array.from(this.store.keys())[index] ?? null);
  }

  removeItem(key: string): Promise<void> {
    this.store.delete(key);
    delete (this as Record<string, unknown>)[key];
    return Promise.resolve();
  }

  setItem(key: string, value: string): Promise<void> {
    this.store.set(key, value);
    (this as Record<string, unknown>)[key] = value;
    return Promise.resolve();
  }

  useSize() {
    return Promise.resolve({ unit: 'KB', value: 1 });
  }

  residueSize() {
    return Promise.resolve({ unit: 'KB', value: 1023 });
  }
}

function installBrowserStorageMocks() {
  const local = new MemoryStorage();
  const session = new MemoryStorage();

  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: local
  });
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: session
  });
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      storage: {
        estimate: () => Promise.resolve({ usage: 1024, quota: 2048 })
      }
    }
  });

  return { local, session };
}

async function createLocalStore(storage = new MemoryStorage()) {
  vi.resetModules();
  installBrowserStorageMocks();
  const { LocalStore } = await import('../packages/localdb/src');

  return new LocalStore(storage);
}

describe('localdb store', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes a database and runs basic CRUD operations', async () => {
    const db = await createLocalStore();

    await expect(
      db.initDB({
        dname: 'unit_db',
        version: 1,
        tables: [
          {
            name: 'users',
            fields: [{ name: 'id' }, { name: 'name' }, { name: 'age' }]
          }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'users',
        values: [
          { id: 1, name: 'Alice', age: 18 },
          { id: 2, name: 'Bob', age: 20 }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS, result: true });

    await expect(db.select({ from: 'users' })).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [
        { id: 1, name: 'Alice', age: 18 },
        { id: 2, name: 'Bob', age: 20 }
      ]
    });

    await expect(
      db.update({
        from: 'users',
        set: { age: 21 },
        where: [{ id: { attr: WhereField.EQUAL, value: 2 } }]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(db.select({ from: 'users' })).resolves.toMatchObject({
      result: [
        { id: 1, name: 'Alice', age: 18 },
        { id: 2, name: 'Bob', age: 21 }
      ]
    });

    await expect(db.del({ from: 'users' })).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: true
    });

    await expect(db.select({ from: 'users' })).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: []
    });
  });

  it('reports mocked storage capacity', async () => {
    const db = await createLocalStore();

    await expect(db.useSize()).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ unit: 'KB', value: 1 }]
    });
    await expect(db.residueSize()).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ unit: 'KB', value: 1023 }]
    });
  });
});
