import { isNum } from '.';

import { AbstractDatabaseOptional } from '@webdb/core';
const isObject = <T>(value: T): boolean =>
  Object.prototype.toString.call(value) === '[object Object]';

type optType = {
  maxSize?: number;
};
// 默认最大的缓存个数
const DEFAULT_MAX_SIZE = 5;
export class LRU {
  private keys: Array<string> = [];
  private stage: Map<string, object> = new Map();
  private options: optType = { maxSize: DEFAULT_MAX_SIZE };

  constructor(opt: number | object) {
    this.normalizeOpt(opt);
  }

  get maxSize() {
    return this.options.maxSize || 0;
  }

  put(key: string, value: AbstractDatabaseOptional): this {
    if (this.size >= this.maxSize) {
      this.keys.shift();
      this.stage.delete(key);
    }

    if (!this.isExist(this.keys, key)) {
      this.keys.push(key);
      this.stage.set(key, value);
    } else {
      this.remove(this.keys, key);
      this.keys.push(key);
    }
    return this;
  }

  get(key: string): this {
    this.stage.get(key);
    return this;
  }

  del(key: string): this {
    this.stage.delete(key);
    return this;
  }

  clean(): this {
    this.keys = [];
    this.stage = new Map();
    return this;
  }

  private normalizeOpt(opt: number | optType) {
    if (isObject(opt)) {
      this.options = opt as optType;
    }
    if (isNum(opt)) {
      this.options.maxSize = opt as number;
    }
  }

  get size() {
    return this.stage.size;
  }

  private isExist(arr: Array<string>, key: string) {
    return arr.indexOf(key) > -1;
  }

  private remove(arr: Array<string>, key: string): void {
    const index = arr.indexOf(key);
    if (index > -1) {
      arr.slice(index, 1);
    }
  }
}
