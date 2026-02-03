import { isNum, isObject } from './utils';

import { AbstractDatabaseOptional } from '@dswda/types';

type optType = {
  maxSize?: number;
};
// 默认最大的缓存个数
const DEFAULT_MAX_SIZE = 5;
export class LRU {
  private keys: Array<string> = [];
  private stage: Map<string, AbstractDatabaseOptional> = new Map();
  private options: optType = { maxSize: DEFAULT_MAX_SIZE };

  constructor(opt: number | object) {
    this.normalizeOpt(opt);
  }

  get maxSize() {
    return this.options.maxSize || 0;
  }

  put(key: string, value: AbstractDatabaseOptional): this {
    // 如果 key 已存在，先移除旧的位置
    if (this.isExist(this.keys, key)) {
      this.remove(this.keys, key);
    } else if (this.size >= this.maxSize) {
      // 缓存满了，移除最旧的（第一个）
      const oldestKey = this.keys.shift();
      if (oldestKey) {
        this.stage.delete(oldestKey);
      }
    }
    // 添加到末尾（最新）
    this.keys.push(key);
    this.stage.set(key, value);
    return this;
  }

  get(key: string): AbstractDatabaseOptional | undefined {
    const value = this.stage.get(key);
    if (value !== undefined) {
      // LRU: 访问后移到末尾
      this.remove(this.keys, key);
      this.keys.push(key);
    }
    return value;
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
      // 修复：使用 splice 而不是 slice
      arr.splice(index, 1);
    }
  }
}
