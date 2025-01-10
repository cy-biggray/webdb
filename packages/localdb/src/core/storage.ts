import { formatUnits, promiseReject } from '@dswda/shared';
import { UseSize } from '.';

export interface StorageFactoryInterface extends Storage {
  useSize(): Promise<UseSize>;
  residueSize(): Promise<UseSize>;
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

  getItem(key: string): string | null {
    return this.storage.getItem(key);
  }

  key(index: number): string | null {
    return this.storage.key(index);
  }

  clear(): void {
    return this.storage.clear();
  }

  removeItem(key: string): void {
    return this.storage.removeItem(key);
  }

  setItem(key: string, value: string): void {
    return this.storage.setItem(key, value);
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
