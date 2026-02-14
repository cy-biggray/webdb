import { isArray } from './utils';

type QueryIndexBucket<T extends object> = Record<string, Array<T>>;

export class MultiValueQueryIndex<T extends object = Record<string, unknown>> {
  index: Map<string, QueryIndexBucket<T>>;
  constructor() {
    this.index = new Map();
  }

  get keys() {
    return Array.from(this.index.keys());
  }

  get(key = ''): QueryIndexBucket<T> | undefined {
    if (!key) return undefined;
    return this.index.get(key);
  }

  has(key = ''): boolean {
    if (!key) return false;
    return this.index.has(key);
  }

  add(key: string, data: T): this {
    if (!this.index.has(key)) {
      this.index.set(key, {});
    }
    const indexValue = this.index.get(key);
    if (!indexValue) {
      return this;
    }

    // 单表字段|临时表重复字段
    const dataRecord = data as Record<string, unknown>;
    const findData = dataRecord[key] ?? dataRecord[key.split('.').pop()!];
    const indexField = String(findData);
    if (Object.prototype.hasOwnProperty.call(indexValue, indexField)) {
      indexValue[indexField].push(data);
    } else {
      indexValue[indexField] = [data];
    }
    return this;
  }

  arrayToIndex(keys: string | Array<string>, arr: Array<T>): this {
    if (!arr.length) return this;
    for (let index = 0; index < arr.length; index++) {
      const data = arr[index];
      if (isArray(keys)) {
        keys.map(key => this.add(key, data));
      } else {
        this.add(keys, data);
      }
    }
    return this;
  }

  value(
    key: string,
    ...args: string[]
  ): QueryIndexBucket<T> | Array<T> | undefined {
    let value: unknown = this.index.get(key);
    if (!args.length) {
      return value as QueryIndexBucket<T> | Array<T> | undefined;
    }
    for (let index = 0; index < args.length; index++) {
      const childKey = args[index];
      if (!value || typeof value !== 'object') {
        return undefined;
      }
      value = (value as Record<string, unknown>)[childKey] ?? undefined;
    }
    return value as Array<T> | QueryIndexBucket<T> | undefined;
  }

  [Symbol.iterator]() {
    const entries = Array.from(this.index.entries());
    let index = 0;
    return {
      next() {
        if (index < entries.length) {
          return {
            value: entries[index++][1],
            done: false
          };
        } else {
          return {
            value: undefined,
            done: true
          };
        }
      }
    };
  }
}
export class QueryIndex {}
