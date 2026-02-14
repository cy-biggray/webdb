import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AlterTableType, ResultCode } from '../packages/types/src';
import type { StorageFactoryInterface } from '../packages/localdb/src/core/storage';
import {
  expectBasicCrudBehavior,
  expectBasicWhereBehavior
} from './storage-behavior';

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
    vi.stubGlobal('__VERSION__', 'test');
    vi.stubGlobal('__DEV__', false);
  });

  it('initializes a database and runs basic CRUD operations', async () => {
    await expectBasicCrudBehavior(createLocalStore, {
      dbName: 'unit_db',
      usersTable: [
        {
          name: 'users',
          fields: [{ name: 'id' }, { name: 'name' }, { name: 'age' }]
        }
      ]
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

  it('filters rows with basic where conditions', async () => {
    await expectBasicWhereBehavior(createLocalStore, {
      dbName: 'where_db',
      usersTable: [
        {
          name: 'users',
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

  it('applies alterTable add actions to localdb schema', async () => {
    const db = await createLocalStore();
    await db.initDB({
      dname: 'alter_db',
      tables: [
        {
          name: 'users',
          fields: [{ name: 'id' }, { name: 'name' }]
        }
      ]
    });

    const alterResult = await db.alterTable({
      name: 'users',
      actions: [
        {
          action: AlterTableType.ADD,
          field: { name: 'email' }
        }
      ]
    });

    expect(alterResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        databaseName: 'alter_db'
      }
    });

    const userTable = db.core.db.getTable('users');
    expect(Object.keys(userTable?.fields || {})).toContain('email');
  });

  it('projects selected fields from localdb query rows', async () => {
    vi.resetModules();
    const { processFields } = await import(
      '../packages/localdb/src/operation/datascraps'
    );

    expect(
      processFields(
        [{ id: 1, name: 'Ada', age: 18 }],
        ['id', { name: 'name', as: 'nickname' }]
      )
    ).toEqual([{ id: 1, nickname: 'Ada' }]);
  });
});
