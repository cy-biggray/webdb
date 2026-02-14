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

function installStorageMocks() {
  const storage = () => {
    const map = new Map<string, string>();
    return {
      get length() {
        return map.size;
      },
      clear() {
        map.clear();
      },
      getItem(key: string) {
        return map.has(key) ? map.get(key)! : null;
      },
      key(index: number) {
        return Array.from(map.keys())[index] ?? null;
      },
      removeItem(key: string) {
        map.delete(key);
      },
      setItem(key: string, value: string) {
        map.set(key, value);
      }
    };
  };
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: storage()
  });
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: storage()
  });
}

async function createCollection() {
  vi.resetModules();
  installNavigatorMock();
  await import('fake-indexeddb/auto');
  const { Collection } = await import('../packages/collection/src');

  return new Collection();
}

async function createCollectionSqlDb() {
  vi.resetModules();
  installNavigatorMock();
  installStorageMocks();
  vi.stubGlobal('__VERSION__', 'test');
  vi.stubGlobal('__DEV__', false);
  await import('fake-indexeddb/auto');
  const { createDB, appStart } = await import('../packages/core/src');
  const parseSql = (await import('../middles/middle-parse-sql/src')).default;

  const app = createDB();
  app.addMiddle(parseSql());
  const db = appStart(app);
  db.switchOrigin('indexeddb');
  return db;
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

  it('allows immediate writes after initDB resolves', async () => {
    const db = await createCollection();
    const dbName = `collection_init_ready_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            primaryKey: 'id',
            fields: [
              { name: 'id' },
              { name: 'name' },
              { name: 'status' },
              { name: 'score' },
              { name: 'flag' }
            ]
          }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'users',
        values: [
          { id: 1, name: 'Alice', status: 'active', score: 0, flag: false },
          { id: 2, name: 'Bob', status: 'draft', score: 0, flag: false }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS, result: true });

    await expect(
      db.update({
        from: 'users',
        set: { status: 'ready' },
        where: [
          { score: { attr: '=', value: 0 }, flag: { attr: '=', value: false } }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.select({
        from: 'users',
        where: [{ status: { attr: '=', value: 'ready' } }]
      })
    ).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [
        { id: 1, name: 'Alice', status: 'ready' },
        { id: 2, name: 'Bob', status: 'ready' }
      ]
    });
  });

  it('keeps the main database active after createTable updates inner metadata', async () => {
    const db = await createCollection();
    const dbName = `collection_active_db_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            primaryKey: 'id',
            fields: [{ name: 'id' }, { name: 'name' }]
          }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.createTable({
        name: 'events',
        primaryKey: 'id',
        fields: [{ name: 'id' }, { name: 'type' }]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'users',
        values: [{ id: 1, name: 'Alice' }]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS, result: true });

    await expect(
      db.insert({
        into: 'events',
        values: [{ id: 10, type: 'created' }]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS, result: true });

    await expect(db.select({ from: 'users' })).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ id: 1, name: 'Alice' }]
    });

    await expect(db.select({ from: 'events' })).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ id: 10, type: 'created' }]
    });
  });

  it('keeps join aliases for left and right join rows', async () => {
    const db = await createCollection();
    const dbName = `collection_join_alias_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            primaryKey: 'id',
            fields: [{ name: 'id' }, { name: 'name' }, { name: 'status' }]
          },
          {
            name: 'profiles',
            primaryKey: 'id',
            fields: [{ name: 'id' }, { name: 'userId' }, { name: 'name' }]
          }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'users',
        values: [
          { id: 1, name: 'alice', status: 'active' },
          { id: 2, name: 'bob', status: 'archived' },
          { id: 3, name: 'carol', status: 'active' },
          { id: 4, name: 'dave', status: 'draft' }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'profiles',
        values: [
          { id: 100, userId: 1, name: 'alice-profile' },
          { id: 101, userId: 2, name: 'bob-profile' },
          { id: 102, userId: 3, name: 'carol-profile' },
          { id: 103, userId: 999, name: 'ghost-profile' }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    const leftJoin = await db.select({
      from: 'users',
      fields: [
        { name: 'id', as: 'userId' },
        { name: 'name', as: 'userName' },
        { name: 'profiles.id', as: 'profileId' },
        { name: 'profiles.name', as: 'profileName' }
      ],
      join: [
        {
          name: 'profiles',
          type: 'left join',
          on: [
            {
              'users.id': { attr: '=', value: 'profiles.userId' }
            }
          ]
        }
      ]
    });

    expect(leftJoin).toMatchObject({ type: ResultCode.SUCCESS });
    expect(
      leftJoin.result.filter(
        row =>
          (row as Record<string, unknown>).userId === 3 ||
          (row as Record<string, unknown>).userId === 4
      )
    ).toEqual([
      {
        userId: 3,
        userName: 'carol',
        profileId: 102,
        profileName: 'carol-profile'
      },
      {
        userId: 4,
        userName: 'dave',
        profileId: undefined,
        profileName: undefined
      }
    ]);

    const rightJoin = await db.select({
      from: 'users',
      fields: [
        { name: 'id', as: 'userId' },
        { name: 'name', as: 'userName' },
        { name: 'profiles.id', as: 'profileId' },
        { name: 'profiles.userId', as: 'profileUserId' },
        { name: 'profiles.name', as: 'profileName' }
      ],
      join: [
        {
          name: 'profiles',
          type: 'right join',
          on: [
            {
              'users.id': { attr: '=', value: 'profiles.userId' }
            }
          ]
        }
      ]
    });

    expect(rightJoin).toMatchObject({ type: ResultCode.SUCCESS });
    expect(
      rightJoin.result.find(
        row => (row as Record<string, unknown>).profileId === 103
      )
    ).toEqual({
      userId: undefined,
      userName: undefined,
      profileId: 103,
      profileUserId: 999,
      profileName: 'ghost-profile'
    });
  });

  it('runs sql left join with aliases through middleware', async () => {
    const db = await createCollectionSqlDb();
    const dbName = `collection_sql_join_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            primaryKey: 'id',
            fields: [{ name: 'id' }, { name: 'name' }]
          },
          {
            name: 'profiles',
            primaryKey: 'id',
            fields: [{ name: 'id' }, { name: 'userId' }, { name: 'name' }]
          }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'users',
        values: [
          { id: 1, name: 'alice' },
          { id: 3, name: 'carol' },
          { id: 4, name: 'dave' }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'profiles',
        values: [
          { id: 100, userId: 1, name: 'alice-profile' },
          { id: 102, userId: 3, name: 'carol-profile' }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.sql(
        'select id as userId, profiles.id as profileId from users left join profiles on users.id = profiles.userId'
      )
    ).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [
        { userId: 1, profileId: 100 },
        { userId: 3, profileId: 102 },
        { userId: 4 }
      ]
    });
  });

  it('runs sql update with OR conditions through middleware', async () => {
    const db = await createCollectionSqlDb();
    const dbName = `collection_sql_update_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            primaryKey: 'id',
            fields: [{ name: 'id' }, { name: 'name' }, { name: 'status' }]
          }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.insert({
        into: 'users',
        values: [
          { id: 1, name: 'alice', status: 'active' },
          { id: 2, name: 'bob', status: 'archived' },
          { id: 3, name: 'dave', status: 'draft' }
        ]
      })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

    await expect(
      db.sql(
        "update users set status = 'done' where status = 'draft' or status = 'archived'"
      )
    ).resolves.toMatchObject({
      type: ResultCode.SUCCESS
    });

    await expect(
      db.select({
        from: 'users',
        where: [{ status: { attr: '=', value: 'done' } }]
      })
    ).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: [
        { id: 2, name: 'bob', status: 'done' },
        { id: 3, name: 'dave', status: 'done' }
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
