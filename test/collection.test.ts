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

  it('filters rows with basic where conditions', async () => {
    const db = await createCollection();
    const dbName = `collection_where_${Date.now()}`;

    await db.initDB({
      dname: dbName,
      version: 1,
      tables: [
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
    await db.insert({
      into: 'users',
      values: [
        { id: 1, name: 'Alice', age: 18, status: 'active', score: 0 },
        { id: 2, name: 'Bob', age: 20, status: 'inactive', score: 5 },
        { id: 3, name: 'Carol', age: 25, status: 'active', score: 10 },
        { id: 4, name: 'Dave', age: 30, status: 'archived', score: 0 }
      ]
    });

    await expect(
      db.select({
        from: 'users',
        where: [{ age: { attr: WhereField.GREATER_THAN, value: 20 } }]
      })
    ).resolves.toMatchObject({
      result: [
        { id: 3, name: 'Carol' },
        { id: 4, name: 'Dave' }
      ]
    });

    await expect(
      db.select({
        from: 'users',
        where: [{ age: { attr: WhereField.BETWEEN, value: [20, 25] } }]
      })
    ).resolves.toMatchObject({
      result: [
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Carol' }
      ]
    });

    await expect(
      db.select({
        from: 'users',
        where: [{ name: { attr: WhereField.LIKE, value: 'a' } }]
      })
    ).resolves.toMatchObject({
      result: [
        { id: 3, name: 'Carol' },
        { id: 4, name: 'Dave' }
      ]
    });

    await expect(
      db.select({
        from: 'users',
        where: [
          { status: { attr: WhereField.IN, value: ['active', 'archived'] } }
        ]
      })
    ).resolves.toMatchObject({
      result: [{ id: 1 }, { id: 3 }, { id: 4 }]
    });

    await expect(
      db.select({
        from: 'users',
        where: [
          {
            status: { attr: WhereField.EQUAL, value: 'active' },
            age: { attr: WhereField.GREATER_THAN, value: 20 }
          }
        ]
      })
    ).resolves.toMatchObject({
      result: [{ id: 3, name: 'Carol' }]
    });

    await expect(
      db.select({
        from: 'users',
        where: [
          { age: { attr: WhereField.LESS_THAN, value: 20 } },
          { name: { attr: WhereField.EQUAL, value: 'Dave' } }
        ]
      })
    ).resolves.toMatchObject({
      result: [
        { id: 1, name: 'Alice' },
        { id: 4, name: 'Dave' }
      ]
    });

    await expect(
      db.select({
        from: 'users',
        where: [{ score: { attr: WhereField.EQUAL, value: 0 } }]
      })
    ).resolves.toMatchObject({
      result: [
        { id: 1, score: 0 },
        { id: 4, score: 0 }
      ]
    });
  });
});
