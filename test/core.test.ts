import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  AbstractDB,
  AcceptType,
  ResultCode,
  SupportCapacity,
  type AlterTable,
  type DataBase,
  type DeleteResult,
  type DeleteType,
  type InsertResult,
  type InsertType,
  type OpenDBSuccess,
  type QueryResult,
  type QueryOptions,
  type ResultData,
  type Table,
  type UpdateResult,
  type UpdateType
} from '../packages/types/src';
import {
  MiddleContextType,
  type Context,
  type Middle,
  type Next
} from '../packages/shared/src';

class MemoryCoreStore extends AbstractDB {
  name = 'memory-core';
  accept = AcceptType.STORE;
  calls: Array<{ type: string; args: unknown[] }> = [];
  supported = new Set<string>([
    SupportCapacity.INIT_DB,
    SupportCapacity.SELECT,
    SupportCapacity.INSERT,
    SupportCapacity.UPDATE,
    SupportCapacity.DELETE,
    SupportCapacity.USE_SIZE
  ]);

  private resolve<R = unknown>(
    type: string,
    args: unknown[]
  ): Promise<ResultData<R>> {
    this.calls.push({ type, args });
    return Promise.resolve({
      type: ResultCode.SUCCESS,
      result: { type, args }
    } as ResultData<R>);
  }

  delDB(name: string) {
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

  createTable(table: Table, version?: number) {
    return this.resolve(SupportCapacity.CREATE_TABLE, [table, version]);
  }

  alterTable(table: AlterTable, version?: number) {
    return this.resolve(SupportCapacity.ALTER_TABLE, [table, version]);
  }

  dropTable(tableName: string, version?: number) {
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

  sql(sql: string) {
    return this.resolve(SupportCapacity.SQL, [sql]);
  }

  useSize() {
    return this.resolve(SupportCapacity.USE_SIZE, []);
  }

  residueSize() {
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
});
