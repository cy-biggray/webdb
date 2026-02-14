import { formatUnits, promiseReject, promiseResolve } from '@dswda/shared';
import type { StorageSize } from '@dswda/types';

export interface AsyncStorage {
  readonly length: number;
  clear(): Promise<void>;
  getItem(key: string): Promise<string | null | undefined>;
  key(index: number): Promise<string | null | undefined>;
  removeItem(key: string): Promise<void>;
  setItem(key: string, value: string): Promise<void>;
}

// export interface StorageFactoryInterface extends Storage {
export interface StorageFactoryInterface extends AsyncStorage {
  useSize(): Promise<StorageSize>;
  residueSize(): Promise<StorageSize>;
}

const globalNavigator =
  typeof globalThis !== 'undefined' ? globalThis.navigator : undefined;
export const supportEstimate = !!(
  globalNavigator &&
  globalNavigator.storage &&
  globalNavigator.storage.estimate
);

/**
 * 只接受 STORAGE
 * 如果需要其他的storage，请继承后重写 @override 方法
 */

export class StorageFactory implements StorageFactoryInterface {
  storage?: Storage;

  constructor(storage?: Storage) {
    this.storage = storage;
  }

  private getStorage() {
    if (!this.storage) {
      throw new Error('The current runtime does not support Web Storage');
    }
    return this.storage;
  }

  get length() {
    return this.storage ? this.storage.length : 0;
  }

  getItem(key: string): Promise<string | null | undefined> {
    return promiseResolve(this.getStorage().getItem(key));
  }

  key(index: number): Promise<string | null | undefined> {
    return promiseResolve(this.getStorage().key(index));
  }

  clear() {
    return promiseResolve(this.getStorage().clear());
  }

  removeItem(key: string) {
    return promiseResolve(this.getStorage().removeItem(key));
  }

  setItem(key: string, value: string) {
    return promiseResolve(this.getStorage().setItem(key, value));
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
