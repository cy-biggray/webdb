import { formatUnits, promiseReject, promiseResolve } from '@dswda/shared';
import type { StorageSize } from '@dswda/types';

export interface AsyncStorage {
  readonly length: number;
  clear(): Promise<void>;
  getItem(key: string): Promise<string | null | undefined>;
  key(index: number): Promise<string | null | undefined>;
  removeItem(key: string): Promise<void>;
  setItem(key: string, value: string): Promise<void>;
  [name: string]: any | Promise<any>;
}

// export interface StorageFactoryInterface extends Storage {
export interface StorageFactoryInterface extends AsyncStorage {
  useSize(): Promise<StorageSize>;
  residueSize(): Promise<StorageSize>;
}

export const supportEstimate = !!(
  navigator.storage && navigator.storage.estimate
);

/**
 * 只接受 STORAGE
 * 如果需要其他的storage，请继承后重写 @override 方法
 */

export class StorageFactory implements StorageFactoryInterface {
  storage: Storage = localStorage;

  constructor(storage: Storage) {
    this.storage = storage;
  }

  get length() {
    return this.storage.length;
  }

  getItem(key: string): Promise<string | null | undefined> {
    return promiseResolve(this.storage.getItem(key));
  }

  key(index: number): Promise<string | null | undefined> {
    return promiseResolve(this.storage.key(index));
  }

  clear() {
    return promiseResolve(this.storage.clear());
  }

  removeItem(key: string) {
    return promiseResolve(this.storage.removeItem(key));
  }

  setItem(key: string, value: string) {
    return promiseResolve(this.storage.setItem(key, value));
  }

  // @override
  async useSize() {
    if (!supportEstimate) {
      return promiseReject(
        'The current browser does not support storage statistics'
      );
    }
    const { usage = 0 } = await navigator.storage.estimate();
    return formatUnits(usage);
  }

  //   @override
  async residueSize() {
    if (!supportEstimate) {
      return promiseReject(
        'The current browser does not support storage statistics'
      );
    }
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    return formatUnits(quota - usage);
  }
}
