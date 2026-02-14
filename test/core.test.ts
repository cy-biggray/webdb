import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  AbstractDB,
  AcceptType,
  JoinType,
  ResultCode,
  ReturnType,
  SupportCapacity,
  WhereField,
  type AlterTable,
  type DataBase,
  type DatabaseDeleteResult,
  type DeleteResult,
  type DeleteType,
  type InsertResult,
  type InsertType,
  type OpenDBSuccess,
  type QueryResult,
  type QueryOptions,
  type ResultData,
  type SqlResult,
  type StorageSizeResult,
  type Table,
  type TableMutationResult,
  type UpdateResult,
  type UpdateType
} from '../packages/types/src';
import {
  MiddleContextType,
  type Context,
  type Middle,
  type Next
} from '../packages/shared/src';
import type { OperationArgs } from '../packages/core/src/common';

class MemoryCoreStore extends AbstractDB {
  name = 'memory-core';
  accept = AcceptType.STORE;
  calls: Array<{ type: string; args: OperationArgs }> = [];
  supported = new Set<string>([
    SupportCapacity.CREATE_DB,
    SupportCapacity.INIT_DB,
    SupportCapacity.SELECT,
    SupportCapacity.INSERT,
    SupportCapacity.UPDATE,
    SupportCapacity.DELETE,
    SupportCapacity.DEL_DB,
    SupportCapacity.USE_SIZE
  ]);

  private resolve<R = unknown>(
    type: string,
    args: OperationArgs
  ): Promise<ResultData<R>> {
    this.calls.push({ type, args });
    return Promise.resolve({
      type: ResultCode.SUCCESS,
      result: { type, args }
    } as ResultData<R>);
  }

  delDB(name: string): Promise<ResultData<DatabaseDeleteResult>> {
    return this.resolve(SupportCapacity.DEL_DB, [name]);
  }

  createDB(options: DataBase): Promise<ResultData<OpenDBSuccess>> {
    return this.resolve(SupportCapacity.CREATE_DB, [options]);
  }

  initDB(options: DataBase): Promise<ResultData<OpenDBSuccess>> {
    return this.resolve(SupportCapacity.INIT_DB, [options]);
  }

  select(options: QueryOptions): Promise<ResultData<QueryResult>> {
    return this.resolve(SupportCapacity.SELECT, [options]);
  }

  insert(options: InsertType): Promise<ResultData<InsertResult>> {
    return this.resolve(SupportCapacity.INSERT, [options]);
  }

  update(options: UpdateType): Promise<ResultData<UpdateResult>> {
    return this.resolve(SupportCapacity.UPDATE, [options]);
  }

  del(options: DeleteType): Promise<ResultData<DeleteResult>> {
    return this.resolve(SupportCapacity.DELETE, [options]);
  }

  createTable(
    table: Table,
    version?: number
  ): Promise<ResultData<TableMutationResult>> {
    return this.resolve(SupportCapacity.CREATE_TABLE, [table, version]);
  }

  alterTable(
    table: AlterTable,
    version?: number
  ): Promise<ResultData<TableMutationResult>> {
    return this.resolve(SupportCapacity.ALTER_TABLE, [table, version]);
  }

  dropTable(
    tableName: string,
    version?: number
  ): Promise<ResultData<TableMutationResult>> {
    return this.resolve(SupportCapacity.DROP_TABLE, [tableName, version]);
  }

  supportMethods() {
    return Array.from(this.supported);
  }

  existMethod(name: string) {
    return typeof this[name as keyof this] === 'function';
  }

  isSupportMethod(name: string) {
    return this.supported.has(name);
  }

  sql<R = unknown>(sql: string): Promise<ResultData<SqlResult<R>>> {
    return this.resolve(SupportCapacity.SQL, [sql]);
  }

  useSize(): Promise<ResultData<StorageSizeResult>> {
    return this.resolve(SupportCapacity.USE_SIZE, []);
  }

  residueSize(): Promise<ResultData<StorageSizeResult>> {
    return this.resolve(SupportCapacity.RESUDUE_SIZE, []);
  }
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
  const storage = {
    length: 0,
    clear: vi.fn(),
    getItem: vi.fn(),
    key: vi.fn(),
    removeItem: vi.fn(),
    setItem: vi.fn()
  };

  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: storage
  });
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: { ...storage }
  });
}

function installWorkerMock() {
  class MockWorker {
    onmessage: ((event: { data: unknown }) => void) | null = null;
    onerror: ((error: unknown) => void) | null = null;

    postMessage(_data: unknown) {}

    terminate() {}
  }

  Object.defineProperty(globalThis, 'Worker', {
    configurable: true,
    value: MockWorker
  });
}

describe('core app', () => {
  beforeEach(async () => {
    vi.restoreAllMocks();
    vi.stubGlobal('__VERSION__', 'test');
    vi.stubGlobal('__DEV__', false);
    installNavigatorMock();
    installStorageMocks();
    const { cleanActiveDb } = await import('../packages/core/src');
    cleanActiveDb();
  });

  it('registers custom stores and switches active store', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const app = createAPP();
    const firstStore = new MemoryCoreStore();
    const secondStore = new MemoryCoreStore();
    secondStore.name = 'memory-core-second';

    app.useStore(firstStore).useStore(secondStore);
    expect(app.setStore(firstStore.name)).toBe(true);

    const db = appStart(app);
    expect(db.storeNames()).toContain(firstStore.name);
    expect(db.currentStoreName).toBe(firstStore.name);

    expect(db.switchOrigin(secondStore.name)).toBe(true);
    expect(db.currentStoreName).toBe(secondStore.name);
    expect(db.switchOrigin('missing-store')).toBe(false);
  });

  it('keeps active stores isolated across app instances', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const appA = createAPP();
    const appB = createAPP();
    const appAStore = new MemoryCoreStore();
    const appASecondStore = new MemoryCoreStore();
    const appBStore = new MemoryCoreStore();
    const appBSecondStore = new MemoryCoreStore();

    appAStore.name = 'app-a-primary';
    appASecondStore.name = 'app-a-second';
    appBStore.name = 'app-b-primary';
    appBSecondStore.name = 'app-b-second';

    appA.useStore(appAStore).useStore(appASecondStore);
    appB.useStore(appBStore).useStore(appBSecondStore);
    appA.setStore(appAStore.name);
    appB.setStore(appBStore.name);

    const dbA = appStart(appA);
    const dbB = appStart(appB);

    expect(dbA.currentStoreName).toBe(appAStore.name);
    expect(dbB.currentStoreName).toBe(appBStore.name);

    expect(dbA.switchOrigin(appASecondStore.name)).toBe(true);
    expect(dbA.currentStoreName).toBe(appASecondStore.name);
    expect(dbB.currentStoreName).toBe(appBStore.name);

    expect(dbB.switchOrigin(appBSecondStore.name)).toBe(true);
    expect(dbA.currentStoreName).toBe(appASecondStore.name);
    expect(dbB.currentStoreName).toBe(appBSecondStore.name);
  });

  it('runs request and response middleware around store execution', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const app = createAPP();
    const store = new MemoryCoreStore();
    const events: string[] = [];

    const requestMiddle: Middle = (context: Context, next: Next) => {
      events.push(`request:${context.request?.result.type}`);
      const payload = context.request?.result.data[0] as QueryOptions;
      payload.fields = ['id'];
      next();
      return context.request!;
    };

    const responseMiddle: Middle = (context: Context, next: Next) => {
      events.push(`response:${context.response?.result.type}`);
      context.response!.result.data = {
        type: ResultCode.SUCCESS,
        result: ['from-response-middle']
      };
      next();
      return context.response!;
    };

    app.useStore(store);
    app.setStore(store.name);
    app.addMiddle({
      name: 'request-recorder',
      type: MiddleContextType.REQUEST,
      setup: requestMiddle
    });
    app.addMiddle({
      name: 'response-recorder',
      type: MiddleContextType.RESPONSE,
      setup: responseMiddle
    });

    const db = appStart(app);
    await expect(db.select({ from: 'users' })).resolves.toEqual({
      type: ResultCode.SUCCESS,
      result: ['from-response-middle']
    });

    expect(events).toEqual(['request:select', 'response:select']);
    expect(store.calls[0]).toMatchObject({
      type: SupportCapacity.SELECT,
      args: [{ from: 'users', fields: ['id'] }]
    });
  });

  it('rejects startup without a registered store', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const app = createAPP();
    app.storeType.active = 'missing-store';

    expect(() => appStart(app)).toThrow('No store registered');
  });

  it('rejects operations unsupported by the active store', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const app = createAPP();
    const store = new MemoryCoreStore();
    store.supported.delete(SupportCapacity.SELECT);

    app.useStore(store);
    app.setStore(store.name);

    const db = appStart(app);
    await expect(db.select({ from: 'users' })).rejects.toBe(
      'Method "select" not supported'
    );
    expect(store.calls).toEqual([]);
  });

  it('initializes worker pool on app runtime instead of global singleton', async () => {
    installWorkerMock();
    const { appStart, createAPP } = await import('../packages/core/src');
    const { workerPool } = await import('../packages/shared/src');
    const app = createAPP();
    const store = new MemoryCoreStore();

    app.config.model = 'worker';
    app.useStore(store);
    app.setStore(store.name);

    appStart(app);

    expect(app._runtime.workerPool).toBeTruthy();
    expect(workerPool).toBeUndefined();
  });

  it('exposes get/set/delDB convenience methods with normalized payloads', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const app = createAPP();
    const store = new MemoryCoreStore();

    app.useStore(store);
    app.setStore(store.name);

    const db = appStart(app);
    await db.get('users');
    await db.set('users', { id: 1, name: 'Ada' });
    await db.delDB('demo-db');

    expect(store.calls).toEqual([
      {
        type: SupportCapacity.SELECT,
        args: [{ from: 'users' }]
      },
      {
        type: SupportCapacity.INSERT,
        args: [{ into: 'users', values: [{ id: 1, name: 'Ada' }] }]
      },
      {
        type: SupportCapacity.DEL_DB,
        args: ['demo-db']
      }
    ]);
  });

  it('narrows core helper guards for store, plugin and return results', async () => {
    const {
      checkPlugin,
      checkStore,
      returnAbnormalParameters,
      returnNormalParameters
    } = await import('../packages/core/src/help');
    const validStore: unknown = new MemoryCoreStore();
    const invalidStore: unknown = { name: 'fake-store' };
    const validPlugin: unknown = {
      name: 'plugin-a',
      type: 1,
      instance: () => ({})
    };
    const invalidPlugin: unknown = {
      name: '',
      type: 1,
      instance: () => ({})
    };
    const normalResult = {
      type: 1,
      data: { from: 'users' }
    };
    const errorResult = {
      type: 2,
      message: 'invalid'
    };

    expect(checkStore(validStore)).toBe(true);
    expect(checkStore(invalidStore)).toBe(false);
    expect(checkPlugin(validPlugin)).toBe(true);
    expect(checkPlugin(invalidPlugin)).toBe(false);
    expect(returnNormalParameters(normalResult)).toBe(true);
    expect(returnAbnormalParameters(errorResult)).toBe(true);

    if (checkStore(validStore)) {
      const narrowedStore: AbstractDB = validStore;
      expect(narrowedStore.name).toBe('memory-core');
    }
    if (checkPlugin(validPlugin)) {
      const pluginName: string = validPlugin.name;
      expect(pluginName).toBe('plugin-a');
    }
    if (returnNormalParameters(normalResult)) {
      expect(normalResult.data).toEqual({ from: 'users' });
    }
    if (returnAbnormalParameters(errorResult)) {
      expect(errorResult.message).toBe('invalid');
    }
  });

  it('normalizes where, join and field options with stable edge cases', async () => {
    const {
      normalizeOptionField,
      normalizeOptionFields,
      normalizeOptionJoin,
      normalizeOptionJoinMeta,
      normalizeOptionWhere,
      normalizeOptionWhereMeta
    } = await import('../packages/core/src/help');

    expect(
      normalizeOptionWhereMeta({
        age: { attr: WhereField.GREATER_THAN, value: 0 },
        enabled: { attr: WhereField.EQUAL, value: false },
        nickname: { attr: WhereField.EQUAL, value: '' },
        missing: { attr: WhereField.EQUAL, value: undefined }
      })
    ).toEqual({
      age: { attr: WhereField.GREATER_THAN, value: 0 },
      enabled: { attr: WhereField.EQUAL, value: false },
      nickname: { attr: WhereField.EQUAL, value: '' }
    });

    expect(
      normalizeOptionWhere([
        { age: { attr: WhereField.GREATER_THAN, value: 0 } },
        { invalid: { attr: 'bad', value: 1 } }
      ])
    ).toEqual([{ age: { attr: WhereField.GREATER_THAN, value: 0 } }, {}]);

    expect(
      normalizeOptionJoinMeta({
        name: 'profiles',
        on: [{ userId: { attr: WhereField.EQUAL, value: 0 } }]
      })
    ).toEqual({
      name: 'profiles',
      as: undefined,
      type: JoinType.INNER_JOIN,
      on: [{ userId: { attr: WhereField.EQUAL, value: 0 } }]
    });

    expect(
      normalizeOptionJoin([
        {
          name: 'profiles',
          on: [{ userId: { attr: WhereField.EQUAL, value: false } }]
        },
        { name: '', type: JoinType.LEFT_JOIN }
      ])
    ).toEqual([
      {
        name: 'profiles',
        as: undefined,
        type: JoinType.INNER_JOIN,
        on: [{ userId: { attr: WhereField.EQUAL, value: false } }]
      }
    ]);

    expect(normalizeOptionField('id')).toEqual({ name: 'id', as: '' });
    expect(normalizeOptionField({ name: 'user.name', as: 'name' })).toEqual({
      name: 'user.name',
      as: 'name'
    });
    expect(normalizeOptionField({ name: '' })).toBeUndefined();

    expect(
      normalizeOptionFields([
        { name: 'id' },
        { name: 'nickname', as: 'name' },
        '*',
        { name: '' }
      ])
    ).toEqual([{ name: '*', as: '' }]);

    const normalResult = {
      type: ReturnType.PARAM as const,
      data: {
        where: normalizeOptionWhere([
          { age: { attr: WhereField.GREATER_THAN, value: 0 } }
        ])
      }
    };
    expect(normalResult.data.where).toEqual([
      { age: { attr: WhereField.GREATER_THAN, value: 0 } }
    ]);
  });

  it('normalizes main query entrypoints without mutating caller input', async () => {
    const {
      normalizeDeleteOptions,
      normalizeInsertOptions,
      normalizeOptionHaving,
      normalizeSelectOptions,
      normalizeUpdateOptions
    } = await import('../packages/core/src/help');

    const rawSelect = {
      from: 'users',
      fields: ['id', { name: 'nickname', as: 'name' }, { bad: true }],
      join: [
        {
          name: 'profiles',
          on: [{ userId: { attr: WhereField.EQUAL, value: 0 } }]
        }
      ],
      where: [{ enabled: { attr: WhereField.EQUAL, value: false } }],
      order: 'id',
      limit: '1, 2'
    };
    const selectResult = normalizeSelectOptions(rawSelect);
    expect(selectResult).toEqual({
      type: ReturnType.PARAM,
      data: {
        from: 'users',
        fields: [
          { name: 'id', as: '' },
          { name: 'nickname', as: 'name' }
        ],
        join: [
          {
            name: 'profiles',
            as: undefined,
            type: JoinType.INNER_JOIN,
            on: [{ userId: { attr: WhereField.EQUAL, value: 0 } }]
          }
        ],
        where: [{ enabled: { attr: WhereField.EQUAL, value: false } }],
        order: { field: 'id', sequence: 'asc' },
        limit: '1, 2'
      }
    });
    expect(selectResult.data).not.toBe(rawSelect);
    expect(rawSelect).toEqual({
      from: 'users',
      fields: ['id', { name: 'nickname', as: 'name' }, { bad: true }],
      join: [
        {
          name: 'profiles',
          on: [{ userId: { attr: WhereField.EQUAL, value: 0 } }]
        }
      ],
      where: [{ enabled: { attr: WhereField.EQUAL, value: false } }],
      order: 'id',
      limit: '1, 2'
    });

    expect(normalizeOptionHaving('count(id) > 1')).toBe('count(id) > 1');
    expect(normalizeOptionHaving({ count: 1 })).toBeUndefined();

    const rawUpdate = {
      from: 'users',
      set: { enabled: false },
      where: [{ enabled: { attr: WhereField.EQUAL, value: false } }]
    };
    const updateResult = normalizeUpdateOptions(rawUpdate);
    expect(updateResult).toEqual({
      type: ReturnType.PARAM,
      data: {
        from: 'users',
        set: { enabled: false },
        where: [{ enabled: { attr: WhereField.EQUAL, value: false } }]
      }
    });
    expect(updateResult.data).not.toBe(rawUpdate);
    expect(rawUpdate).toEqual({
      from: 'users',
      set: { enabled: false },
      where: [{ enabled: { attr: WhereField.EQUAL, value: false } }]
    });

    expect(normalizeDeleteOptions('users')).toEqual({
      type: ReturnType.NONE,
      data: { from: 'users' }
    });

    const rawInsert = {
      into: 'users',
      values: [{ id: 1 }, null, { name: 'alice' }]
    };
    const insertResult = normalizeInsertOptions(rawInsert);
    expect(insertResult).toEqual({
      type: ReturnType.PARAM,
      data: {
        into: 'users',
        values: [{ id: 1 }, { name: 'alice' }]
      }
    });
    expect(insertResult.data).not.toBe(rawInsert);
    expect(rawInsert).toEqual({
      into: 'users',
      values: [{ id: 1 }, null, { name: 'alice' }]
    });
  });

  it('normalizes database entrypoint args without mutating source options', async () => {
    const { appStart, createAPP } = await import('../packages/core/src');
    const { normalizeDatabaseOptions } = await import(
      '../packages/core/src/help'
    );

    const rawOptions = {
      dname: 'demo_db',
      version: 2,
      tables: {
        users: '++id,name'
      }
    };

    const normalizedFromObject = normalizeDatabaseOptions([rawOptions]);
    expect(normalizedFromObject).toEqual({
      dname: 'demo_db',
      version: 2,
      tables: [
        {
          name: 'users',
          auto: true,
          primaryKey: 'id',
          fields: [{ name: 'id' }, { name: 'name' }]
        }
      ]
    });
    expect(rawOptions).toEqual({
      dname: 'demo_db',
      version: 2,
      tables: {
        users: '++id,name'
      }
    });

    expect(
      normalizeDatabaseOptions(['demo_db', { users: '++id,name' }, 3])
    ).toEqual({
      dname: 'demo_db',
      version: 3,
      tables: [
        {
          name: 'users',
          auto: true,
          primaryKey: 'id',
          fields: [{ name: 'id' }, { name: 'name' }]
        }
      ]
    });

    const app = createAPP();
    const store = new MemoryCoreStore();
    app.useStore(store);
    app.setStore(store.name);
    const db = appStart(app);

    await expect(
      db.createDB('demo_db', { users: '++id,name' })
    ).resolves.toMatchObject({ type: ResultCode.SUCCESS });
    await expect(db.initDB(rawOptions)).resolves.toMatchObject({
      type: ResultCode.SUCCESS
    });

    expect(store.calls[0]).toMatchObject({
      type: SupportCapacity.CREATE_DB,
      args: [
        {
          dname: 'demo_db',
          tables: [
            {
              name: 'users',
              auto: true,
              primaryKey: 'id',
              fields: [{ name: 'id' }, { name: 'name' }]
            }
          ]
        }
      ]
    });
    expect(store.calls[1]).toMatchObject({
      type: SupportCapacity.INIT_DB,
      args: [
        {
          dname: 'demo_db',
          version: 2,
          tables: [
            {
              name: 'users',
              auto: true,
              primaryKey: 'id',
              fields: [{ name: 'id' }, { name: 'name' }]
            }
          ]
        }
      ]
    });
  });
});
