import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResultCode } from '../packages/types/src';
import {
  expectBasicCrudBehavior,
  expectBasicWhereBehavior
} from './storage-behavior';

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
});
