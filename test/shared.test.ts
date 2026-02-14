import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResultCode, ResultType } from '../packages/types/src';
import { Config } from '../packages/shared/src/config';
import {
  checkMiddle,
  isMiddleModel,
  isMiddleType,
  parseRequestMiddle,
  MiddleContextType
} from '../packages/shared/src/middle';
import { resultCB, resultFactory } from '../packages/shared/src/result';
import {
  clone,
  arrayToMap,
  customObject,
  formatUnits,
  get,
  getKeys,
  getLength,
  hasOwn,
  isArray,
  isBaseType,
  isBoole,
  isEmpty,
  isEqual,
  isFunction,
  isNaNValue,
  isNum,
  isNull,
  isObject,
  isPromise,
  isUnf,
  objectClean,
  objectIterator,
  objToArray,
  proto,
  isSimpleType,
  isString,
  toArray,
  mergeObject,
  wait
} from '../packages/shared/src/utils';
import {
  promise,
  promiseAll,
  promiseReject,
  promiseResolve
} from '../packages/shared/src/promise';
import { setFieldAs } from '../packages/shared/src/setFieldAs';
import { assignJoin } from '../packages/shared/src/assignJoin';
import { MultiValueQueryIndex } from '../packages/shared/src/queryIndex';
import { normalizeStoreOptions } from '../packages/shared/src/db/store';
import { sortBy } from '../packages/shared/src/sortBy';
import { WorkerPool } from '../packages/shared/src/workpool';

beforeEach(() => {
  vi.stubGlobal('__DEV__', false);
});

describe('shared utils', () => {
  it('checks common value types', () => {
    const asyncFn = async () => undefined;
    const narrowedFn: (...args: Array<unknown>) => unknown = asyncFn;
    const maybeNull: string | null = null;
    const maybeUndefined: string | undefined = undefined;

    expect(isObject({ name: 'webdb' })).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isArray([1, 2])).toBe(true);
    expect(isString('webdb')).toBe(true);
    expect(isFunction(asyncFn)).toBe(true);
    expect(isNum(1)).toBe(true);
    expect(isBoole(false)).toBe(true);
    expect(isPromise(Promise.resolve('ok'))).toBe(true);
    expect(isBaseType(() => undefined)).toBe(true);
    expect(isBaseType(1)).toBe(true);
    expect(isBaseType(null)).toBe(false);
    expect(isNull(maybeNull)).toBe(true);
    expect(isUnf(maybeUndefined)).toBe(true);
    expect(isNaNValue(Number.NaN)).toBe(true);
    expect(isSimpleType(undefined)).toBe(false);
    expect(isSimpleType(Number.NaN)).toBe(false);
    expect(isSimpleType(() => undefined)).toBe(true);
    expect(isSimpleType('value')).toBe(true);
    expect(typeof narrowedFn).toBe('function');
    if (isNull(maybeNull)) {
      const narrowedNull: null = maybeNull;
      expect(narrowedNull).toBeNull();
    }
    if (isUnf(maybeUndefined)) {
      const narrowedUndefined: undefined = maybeUndefined;
      expect(narrowedUndefined).toBeUndefined();
    }
  });

  it('reads object keys and own-property length safely', () => {
    const source = { id: 1, name: 'webdb' };
    const typedKeys: Array<'id' | 'name'> = getKeys(source);
    const arrayKeys = getKeys(['a', 'b']);

    expect(typedKeys).toEqual(['id', 'name']);
    expect(arrayKeys).toEqual(['0', '1']);
    expect(getLength(source)).toBe(2);
    expect(getLength(['a', 'b'])).toBe(2);
    expect(getLength(undefined)).toBe(0);
    expect(hasOwn(source, 'id')).toBe(true);
    expect(hasOwn(source, 'missing')).toBe(false);
  });

  it('reads nested values with default fallback', () => {
    const source = { request: { result: { type: 'select' } } };
    const directSource = { id: 1, name: 'webdb' };
    const currentType: string | undefined = get(source, 'request.result.type');
    const fallbackVersion: number = get(source, 'request.result.version', 1);
    const echoedSource: typeof directSource = get(directSource);

    expect(currentType).toBe('select');
    expect(get(source, 'request.missing.type', 'default')).toBe('default');
    expect(get([], 'request.result.type', 'default')).toBe('default');
    expect(fallbackVersion).toBe(1);
    expect(echoedSource).toEqual(directSource);
  });

  it('compares and clones nested objects', () => {
    const source = { table: { name: 'user', fields: ['id', 'name'] } };
    const copied = clone(source);

    expect(copied).toEqual(source);
    expect(copied).not.toBe(source);
    expect(isEqual(source, copied)).toBe(true);
    expect(isEqual(['id', 'name'], ['id', 'name'])).toBe(true);
    expect(isEqual(['id', 'name'], ['id'])).toBe(false);
    expect(isEqual(source, { table: { name: 'user' } })).toBe(false);
  });

  it('renames object fields while preserving values', () => {
    const renamed: Record<string, string | number> = customObject(
      { id: 1, name: 'tom' },
      field => `user.${field}`
    );

    expect(renamed).toEqual({
      'user.id': 1,
      'user.name': 'tom'
    });
  });

  it('cleans objects with optional in-place mutation', () => {
    const source = { id: 1, name: 'tom' };
    const cleanedCopy: { id: undefined; name: undefined } = objectClean(
      source,
      false
    );

    expect(cleanedCopy).toEqual({
      id: undefined,
      name: undefined
    });
    expect(source).toEqual({ id: 1, name: 'tom' });

    const mutated = objectClean(source, true);
    expect(mutated).toEqual({
      id: undefined,
      name: undefined
    });
    expect(source).toEqual({
      id: undefined,
      name: undefined
    });
  });

  it('merges only plain objects', () => {
    const merged: { a: number; b: number } = mergeObject({ a: 1 }, null, {
      b: 2
    });

    expect(merged).toEqual({
      a: 1,
      b: 2
    });
  });

  it('adds iterable behavior for object keys and mapped values', () => {
    const source = objectIterator({ id: 1, name: 'tom' });
    const mapped = objectIterator(
      { id: 1, name: 'tom' },
      (key, value) => `${key}:${String(value)}`
    );

    expect(source && [...source]).toEqual(['id', 'name']);
    expect(mapped && [...mapped]).toEqual(['id:1', 'name:tom']);
  });

  it('creates a keyed map from typed items', () => {
    expect(
      arrayToMap(['id', 'name'], field => ({ [field]: field.toUpperCase() }))
    ).toEqual({
      id: 'ID',
      name: 'NAME'
    });
  });

  it('converts array-like and object values safely', async () => {
    expect(toArray({ 0: 'a', 1: 'b', length: 2 })).toEqual(['a', 'b']);
    expect(toArray<string>(null)).toEqual([]);
    expect(objToArray({ id: 1, age: 2 })).toEqual([1, 2]);
    expect(objToArray<number>(null)).toEqual([]);
    expect(proto({ id: 1 })).toBe(Object.prototype);
    await expect(wait(0)).resolves.toBe(0);
  });

  it('formats storage units', () => {
    expect(formatUnits(0)).toEqual({ unit: 'KB', value: 0 });
    expect(formatUnits(1024)).toEqual({ unit: 'MB', value: 1 });
    expect(formatUnits(1536)).toEqual({ unit: 'MB', value: 1.5 });
  });

  it('checks empty values consistently', () => {
    const boxedFalse = Object(false);

    expect(isEmpty(undefined)).toBe(true);
    expect(isEmpty(null)).toBe(true);
    expect(isEmpty('')).toBe(true);
    expect(isEmpty([])).toBe(true);
    expect(isEmpty({})).toBe(true);
    expect(isEmpty(boxedFalse)).toBe(true);
    expect(isEmpty({ id: 1 })).toBe(false);
  });
});

describe('shared field helpers', () => {
  it('creates the next field alias', () => {
    expect(setFieldAs('name')).toBe('name(1)');
    expect(setFieldAs('name,name(1),name(4),name(2)')).toBe('name(5)');
    expect(setFieldAs(1 as unknown as string)).toBe('');
  });

  it('keeps duplicate field values by renaming later keys', () => {
    expect(assignJoin({ id: 1 }, { id: 2, name: 'tom' })).toEqual({
      id: 1,
      'id(1)': 2,
      name: 'tom'
    });
  });
});

describe('shared query index', () => {
  it('builds grouped buckets by key and derived field name', () => {
    const index = new MultiValueQueryIndex<{
      'users.id'?: number;
      id?: number;
    }>();

    index.arrayToIndex('users.id', [{ id: 1 }, { id: 1 }, { id: 2 }]);

    expect(index.keys).toEqual(['users.id']);
    expect(index.value('users.id', '1')).toEqual([{ id: 1 }, { id: 1 }]);
    expect(index.value('users.id', '2')).toEqual([{ id: 2 }]);
  });
});

describe('shared sort helpers', () => {
  it('sorts numeric object fields in asc and desc order', () => {
    const list = [
      { id: 2, order: 20 },
      { id: 1, order: 10 },
      { id: 3, order: 30 }
    ];

    expect(sortBy([...list], 'order')).toEqual([
      { id: 1, order: 10 },
      { id: 2, order: 20 },
      { id: 3, order: 30 }
    ]);
    expect(sortBy([...list], 'id', 'desc')).toEqual([
      { id: 3, order: 30 },
      { id: 2, order: 20 },
      { id: 1, order: 10 }
    ]);
  });
});

describe('shared promise helpers', () => {
  it('resolves single and multiple values', async () => {
    const resolvedText: Promise<string> = promiseResolve('ok');
    const resolvedNumber: Promise<number> = promise<number>(resolve => {
      resolve(1);
    });

    await expect(resolvedText).resolves.toBe('ok');
    await expect(resolvedNumber).resolves.toBe(1);
    await expect(promiseResolve()).resolves.toBeUndefined();
    await expect(
      promiseAll([Promise.resolve(1), Promise.resolve(2)])
    ).resolves.toEqual([1, 2]);
    await expect(promiseReject('fail')).rejects.toBe('fail');
  });
});

describe('shared config', () => {
  it('dispatches warn and error handlers with typed arguments', () => {
    const config = new Config();
    const events: Array<Array<unknown>> = [];

    config.warnHandler = (message, ...args) => {
      events.push(['warn', message, ...args]);
    };
    config.errHandler = (message, ...args) => {
      events.push(['error', message, ...args]);
    };

    config.execWarn('warn-message', { code: 1 });
    config.execError('error-message', 'detail');

    expect(events).toEqual([
      ['warn', 'warn-message', { code: 1 }],
      ['error', 'error-message', 'detail']
    ]);
  });
});

describe('shared worker pool', () => {
  it('unwraps worker protocol responses and keeps legacy payload compatibility', async () => {
    class MockWorker {
      static instances: MockWorker[] = [];
      onmessage: ((event: { data: unknown }) => void) | null = null;
      onerror: ((error: unknown) => void) | null = null;

      constructor(_url?: string) {
        MockWorker.instances.push(this);
      }

      postMessage(data: { id: number; type: string; data: unknown }) {
        if (!this.onmessage) {
          return;
        }
        if (data.type === 'legacy') {
          this.onmessage({ data: { type: 0, result: ['legacy'] } });
          return;
        }
        if (data.type === 'reject') {
          this.onmessage({
            data: {
              id: data.id,
              ok: false,
              error: { message: 'worker failed' }
            }
          });
          return;
        }
        this.onmessage({
          data: {
            id: data.id,
            ok: true,
            result: {
              echoedType: data.type,
              echoedData: data.data
            }
          }
        });
      }

      terminate() {
        return undefined;
      }
    }

    Object.defineProperty(globalThis, 'Worker', {
      configurable: true,
      value: MockWorker
    });

    const workerPool = new WorkerPool(1, 'mock-worker.js');

    await expect(
      workerPool.send({
        type: 'select',
        data: [{ from: 'users' }]
      })
    ).resolves.toEqual({
      echoedType: 'select',
      echoedData: [{ from: 'users' }]
    });

    await expect(
      workerPool.send({
        type: 'legacy',
        data: []
      })
    ).resolves.toEqual({
      type: 0,
      result: ['legacy']
    });

    await expect(
      workerPool.send({
        type: 'reject',
        data: []
      })
    ).rejects.toEqual({
      message: 'worker failed'
    });

    workerPool.destroy();
  });

  it('normalizes worker error events before rejecting tasks', async () => {
    class ErrorWorker {
      onmessage: ((event: { data: unknown }) => void) | null = null;
      onerror: ((error: unknown) => void) | null = null;

      postMessage(_data: unknown) {
        this.onerror?.({
          message: 'Uncaught SyntaxError: missing ) after argument list',
          filename: 'blob:http://localhost/worker',
          lineno: 1,
          colno: 42
        });
      }

      terminate() {
        return undefined;
      }
    }

    Object.defineProperty(globalThis, 'Worker', {
      configurable: true,
      value: ErrorWorker
    });

    const workerPool = new WorkerPool(1, 'mock-worker-error.js');

    await expect(
      workerPool.send({
        type: 'select',
        data: [{ from: 'users' }]
      })
    ).rejects.toEqual({
      message: 'Uncaught SyntaxError: missing ) after argument list',
      filename: 'blob:http://localhost/worker',
      lineno: 1,
      colno: 42,
      error: undefined
    });

    workerPool.destroy();
  });
});

describe('shared middle helpers', () => {
  it('narrows middle model and type values', () => {
    const model = 'pre';
    const middleType = MiddleContextType.REQUEST as string;

    expect(isMiddleModel(model)).toBe(true);
    expect(isMiddleType(middleType)).toBe(true);

    if (isMiddleModel(model)) {
      const narrowedModel: 'pre' | 'normal' | 'last' = model;
      expect(narrowedModel).toBe('pre');
    }
    if (isMiddleType(middleType)) {
      const narrowedType: MiddleContextType = middleType;
      expect(narrowedType).toBe(MiddleContextType.REQUEST);
    }
  });

  it('normalizes middle config defaults and parses request context', () => {
    const middle = checkMiddle({
      name: 'request-log',
      model: 'invalid' as never,
      type: 'invalid' as never,
      setup: context => context.request
    });

    expect(middle).toMatchObject({
      name: 'request-log',
      model: 'pre',
      type: MiddleContextType.REQUEST
    });

    expect(
      parseRequestMiddle(
        {
          type: MiddleContextType.REQUEST,
          result: {
            type: 'select',
            data: [{ from: 'users' }]
          }
        },
        'data'
      )
    ).toEqual([{ from: 'users' }]);
  });
});

describe('shared result helpers', () => {
  it('creates isolated result templates and resolves callbacks', async () => {
    const first = resultFactory(ResultType.DQL);
    first.data.result = ['changed'];
    const second = resultFactory(ResultType.DQL);

    expect(second.data.result).toEqual([]);

    await expect(
      resultCB(ResultType.DML, result => {
        result.success(true);
      })
    ).resolves.toEqual({
      type: ResultCode.SUCCESS,
      result: true
    });
  });
});

describe('shared store helpers', () => {
  it('normalizes string and object store definitions', () => {
    expect(
      normalizeStoreOptions({
        users: '++id,name',
        profile: {
          primaryKey: 'id',
          fields: [{ name: 'id' }, { name: 'nickname' }]
        }
      })
    ).toEqual([
      {
        name: 'users',
        auto: true,
        primaryKey: 'id',
        fields: [{ name: 'id' }, { name: 'name' }]
      },
      {
        name: 'profile',
        auto: false,
        primaryKey: 'id',
        fields: [{ name: 'id' }, { name: 'nickname' }]
      }
    ]);
  });
});
