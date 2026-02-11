import { describe, expect, it } from 'vitest';
import {
  clone,
  formatUnits,
  get,
  isArray,
  isBaseType,
  isEqual,
  isFunction,
  isObject,
  isSimpleType,
  isString,
  mergeObject
} from '../packages/shared/src/utils';
import { promiseAll, promiseResolve } from '../packages/shared/src/promise';
import { setFieldAs } from '../packages/shared/src/setFieldAs';

describe('shared utils', () => {
  it('checks common value types', () => {
    expect(isObject({ name: 'webdb' })).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isArray([1, 2])).toBe(true);
    expect(isString('webdb')).toBe(true);
    expect(isFunction(async () => undefined)).toBe(true);
    expect(isBaseType(1)).toBe(true);
    expect(isBaseType(null)).toBe(false);
    expect(isSimpleType(undefined)).toBe(false);
    expect(isSimpleType(Number.NaN)).toBe(false);
    expect(isSimpleType('value')).toBe(true);
  });

  it('reads nested values with default fallback', () => {
    const source = { request: { result: { type: 'select' } } };

    expect(get(source, 'request.result.type')).toBe('select');
    expect(get(source, 'request.missing.type', 'default')).toBe('default');
    expect(get([], 'request.result.type', 'default')).toBe('default');
  });

  it('compares and clones nested objects', () => {
    const source = { table: { name: 'user', fields: ['id', 'name'] } };
    const copied = clone(source);

    expect(copied).toEqual(source);
    expect(copied).not.toBe(source);
    expect(isEqual(source, copied)).toBe(true);
    expect(isEqual(source, { table: { name: 'user' } })).toBe(false);
  });

  it('merges only plain objects', () => {
    expect(mergeObject({ a: 1 }, null as any, { b: 2 })).toEqual({
      a: 1,
      b: 2
    });
  });

  it('formats storage units', () => {
    expect(formatUnits(0)).toEqual({ unit: 'KB', value: 0 });
    expect(formatUnits(1024)).toEqual({ unit: 'MB', value: 1 });
    expect(formatUnits(1536)).toEqual({ unit: 'MB', value: 1.5 });
  });
});

describe('shared field helpers', () => {
  it('creates the next field alias', () => {
    expect(setFieldAs('name')).toBe('name(1)');
    expect(setFieldAs('name,name(1),name(4),name(2)')).toBe('name(5)');
    expect(setFieldAs(1 as any)).toBe('');
  });
});

describe('shared promise helpers', () => {
  it('resolves single and multiple values', async () => {
    await expect(promiseResolve('ok')).resolves.toBe('ok');
    await expect(
      promiseAll([Promise.resolve(1), Promise.resolve(2)])
    ).resolves.toEqual([1, 2]);
  });
});
