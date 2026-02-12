import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResultCode, WhereField } from '../packages/types/src';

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
    const db = await createCollection();
    const dbName = `collection_unit_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            primaryKey: 'id',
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
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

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
});
