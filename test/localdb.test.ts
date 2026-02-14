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

async function createLocalSqlDb(storage = new MemoryStorage()) {
  vi.resetModules();
  installBrowserStorageMocks();
  vi.stubGlobal('__VERSION__', 'test');
  vi.stubGlobal('__DEV__', false);
  const { createDB, appStart } = await import('../packages/core/src');
  const parseSql = (await import('../middles/middle-parse-sql/src')).default;

  const app = createDB();
  app.addMiddle(parseSql());
  const db = appStart(app);
  db.switchOrigin('localdb');
  return db;
}

async function createLocalRuntimeDb(storage = new MemoryStorage()) {
  vi.resetModules();
  installBrowserStorageMocks();
  vi.stubGlobal('__VERSION__', 'test');
  vi.stubGlobal('__DEV__', false);
  const { createDB, appStart, storeContext } = await import(
    '../packages/core/src'
  );

  const app = createDB();
  const db = appStart(app);
  db.switchOrigin('localdb');
  return { db, storeContext };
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

  it('keeps left join rows and aliases for matched and unmatched records', async () => {
    const db = await createLocalStore();
    const dbName = `localdb_left_join_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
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

    const result = await db.select({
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

    expect(result).toMatchObject({ type: ResultCode.SUCCESS });
    expect(
      result.result.filter(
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
    const db = await createLocalSqlDb();
    const dbName = `localdb_sql_join_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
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
    const db = await createLocalSqlDb();
    const dbName = `local_sql_update_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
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

  it('increments ddl version after each localdb structure change', async () => {
    const db = await createLocalStore();
    const dbName = `local_ddl_version_${Date.now()}`;

    await expect(
      db.initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            fields: [{ name: 'id' }, { name: 'name' }]
          }
        ]
      })
    ).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 1
      }
    });

    await expect(
      db.createTable({
        name: 'events',
        fields: [{ name: 'id' }, { name: 'type' }]
      })
    ).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 2
      }
    });

    const alterResult = await db.alterTable({
      name: 'users',
      actions: [
        {
          action: AlterTableType.ADD,
          field: { name: 'nickname' }
        }
      ]
    });

    expect(alterResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 3
      }
    });

    await expect(db.dropTable('events')).resolves.toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 4
      }
    });
  });

  it('increments ddl version through runtime manager for localdb', async () => {
    const { db, storeContext } = await createLocalRuntimeDb();
    const dbName = `local_runtime_ddl_version_${Date.now()}`;

    const initResult = await db
      .initDB({
        dname: dbName,
        version: 1,
        tables: [
          {
            name: 'users',
            fields: [{ name: 'id' }, { name: 'name' }]
          }
        ]
      })
      .catch(error => {
        throw new Error(`runtime init failed: ${JSON.stringify(error)}`);
      });

    expect(initResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 1
      }
    });

    const activeStoreAfterInit = storeContext.activeStore as unknown as {
      core: {
        db: {
          databaseName: string;
          objectStoreNames(): string[];
          value: { tables?: Record<string, unknown> } | null;
        };
      };
    };

    const persistedAfterInit = JSON.parse(
      await (
        (globalThis as unknown as { localStorage: StorageFactoryInterface })
          .localStorage as StorageFactoryInterface
      ).getItem(`__iternal__database__${dbName}`)
    ) as {
      tables?: Record<string, unknown>;
    } | null;

    expect(activeStoreAfterInit.core.db.databaseName).toBe(dbName);
    expect(activeStoreAfterInit.core.db.objectStoreNames()).toContain('users');
    expect(activeStoreAfterInit.core.db.value?.tables).toHaveProperty('users');
    expect(persistedAfterInit?.tables).toHaveProperty('users');

    const createTableResult = await db
      .createTable({
        name: 'events',
        fields: [{ name: 'id' }, { name: 'type' }]
      })
      .catch(error => {
        throw new Error(`runtime createTable failed: ${JSON.stringify(error)}`);
      });

    expect(createTableResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 2
      }
    });

    const activeStoreAfterCreate = storeContext.activeStore as unknown as {
      core: {
        db: {
          databaseName: string;
          objectStoreNames(): string[];
          value: { tables?: Record<string, unknown> } | null;
        };
      };
    };

    const persistedAfterCreate = JSON.parse(
      await (
        (globalThis as unknown as { localStorage: StorageFactoryInterface })
          .localStorage as StorageFactoryInterface
      ).getItem(`__iternal__database__${dbName}`)
    ) as {
      tables?: Record<string, unknown>;
    } | null;

    expect(persistedAfterCreate?.tables).toHaveProperty('users');
    expect(persistedAfterCreate?.tables).toHaveProperty('events');
    expect(activeStoreAfterCreate.core.db.databaseName).toBe(dbName);
    expect(activeStoreAfterCreate.core.db.objectStoreNames()).toContain(
      'users'
    );
    expect(activeStoreAfterCreate.core.db.objectStoreNames()).toContain(
      'events'
    );
    expect(activeStoreAfterCreate.core.db.value?.tables).toHaveProperty(
      'users'
    );
    expect(activeStoreAfterCreate.core.db.value?.tables).toHaveProperty(
      'events'
    );

    await expect(
      db.createTable({
        name: 'events',
        fields: [{ name: 'id' }, { name: 'type' }]
      })
    ).rejects.toMatchObject({
      type: -1,
      result: {
        message: 'store events already exists'
      }
    });

    const alterResult = await db
      .alterTable({
        name: 'users',
        actions: [
          {
            action: AlterTableType.ADD,
            field: { name: 'nickname' }
          }
        ]
      })
      .catch(error => {
        throw new Error(`runtime alterTable failed: ${JSON.stringify(error)}`);
      });

    expect(alterResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: {
        version: 3
      }
    });

    const persisted = JSON.parse(
      (
        (globalThis as unknown as { localStorage: StorageFactoryInterface })
          .localStorage as StorageFactoryInterface
      ).getItem
        ? await (
            (globalThis as unknown as { localStorage: StorageFactoryInterface })
              .localStorage as StorageFactoryInterface
          ).getItem(`__iternal__database__${dbName}`)
        : 'null'
    ) as {
      tables?: Record<string, unknown>;
    } | null;

    expect(persisted?.tables).toHaveProperty('users');

    const runtimeActiveStore = storeContext.activeStore as unknown as {
      core: {
        db: {
          databaseName: string;
          objectStoreNames(): string[];
          value: { tables?: Record<string, unknown> } | null;
          getTable(
            tableName: string
          ): { data?: Record<string, Record<string, unknown>> } | null;
        };
      };
    };

    expect(runtimeActiveStore.core.db.databaseName).toBe(dbName);
    expect(runtimeActiveStore.core.db.objectStoreNames()).toContain('users');
    expect(runtimeActiveStore.core.db.value?.tables).toHaveProperty('users');
    expect(runtimeActiveStore.core.db.objectStoreNames()).toContain('events');
    expect(runtimeActiveStore.core.db.value?.tables).toHaveProperty('events');

    const managerInsertResult = await db
      .insert({
        into: 'users',
        values: [{ id: 1, name: 'alice', nickname: 'ali' }]
      })
      .catch(error => {
        throw new Error(`manager insert failed: ${JSON.stringify(error)}`);
      });

    expect(managerInsertResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: true
    });

    expect(runtimeActiveStore.core.db.databaseName).toBe(dbName);
    expect(runtimeActiveStore.core.db.objectStoreNames()).toContain('users');
    expect(runtimeActiveStore.core.db.objectStoreNames()).toContain('events');
    expect(runtimeActiveStore.core.db.value?.tables).toHaveProperty('users');
    expect(runtimeActiveStore.core.db.value?.tables).toHaveProperty('events');
    expect(runtimeActiveStore.core.db.getTable('users')?.data).toMatchObject({
      0: { id: 1, name: 'alice', nickname: 'ali' }
    });

    const managerSelectResult = await db
      .select({
        from: 'users'
      })
      .catch(error => {
        throw new Error(`manager select failed: ${JSON.stringify(error)}`);
      });

    expect(managerSelectResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ id: 1, name: 'alice', nickname: 'ali' }]
    });

    const managerWhereSelectResult = await db
      .select({
        from: 'users',
        where: [{ id: { attr: '=', value: 1 } }]
      })
      .catch(error => {
        throw new Error(
          `manager where select failed: ${JSON.stringify(error)}`
        );
      });

    expect(managerWhereSelectResult).toMatchObject({
      type: ResultCode.SUCCESS,
      result: [{ id: 1, name: 'alice', nickname: 'ali' }]
    });
  });
});
