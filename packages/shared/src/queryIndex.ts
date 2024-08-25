import { isArray } from './utils';

export class MultiValueQueryIndex {
  index: Map<string, any>;
  constructor() {
    this.index = new Map();
  }

  get keys() {
    return Array.from(this.index.entries()).map((item: Array<any>) =>
      item.shift()
    );
  }

  get(key = ''): Record<string, Array<object>> | undefined {
    if (!key) return undefined;
    return this.index.get(key);
  }

  has(key = ''): boolean {
    if (!key) return false;
    return this.index.has(key);
  }

  add<T extends Record<string, any>>(key: string, data: T) {
    if (!this.index.has(key)) {
      this.index.set(key, {});
    }
    const indexValue = this.index.get(key);

    // 单表字段|临时表重复字段
    const findData = data[key] || data[key.split('.').pop()!];
    if (
      Object.prototype.hasOwnProperty.call(
        indexValue,
        data[key] || data[key.split('.').pop()!]
      )
    ) {
      indexValue[findData].push(data);
    } else {
      indexValue[findData] = [data];
    }
    return this;
  }

  arrayToIndex<T extends Record<string, any>>(
    keys: string | Array<string>,
    arr: Array<T>
  ): this {
    if (!arr.length) return this;
    for (let index = 0; index < arr.length; index++) {
      const data = arr[index];
      if (isArray(keys)) {
        (keys as Array<string>).map(key => this.add<T>(key, data));
      } else {
        this.add<T>(keys as string, data);
      }
    }
    return this;
  }

  value(key: string, ...args: string[]) {
    let value = this.index.get(key);
    if (!args.length) return value;
    for (let index = 0; index < Array.from(args).length; index++) {
      const childKey = Array.from(args)[index];
      value = value[childKey] ?? undefined;
    }
    return value;
  }

  [Symbol.iterator]() {
    const entries = Array.from(this.index.entries());
    let index = 0;
    return {
      next() {
        if (index < entries.length) {
          return {
            value: entries[index++].pop(),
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
