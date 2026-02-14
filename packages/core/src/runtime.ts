import { AbstractDB } from '@dswda/types';
import { WorkerPool, createWorkerPool } from '@dswda/shared';
import ReadWriteLock from './lock';

export class AppRuntime {
  private _activeStore: AbstractDB | null = null;
  private _lock: ReadWriteLock = ReadWriteLock.init();
  private _workerPool: WorkerPool | null = null;

  get activeStore(): AbstractDB | null {
    return this._activeStore;
  }

  setActiveStore(store: AbstractDB): void {
    this._activeStore = store;
  }

  clearActiveStore(): void {
    this._activeStore = null;
  }

  get lock(): ReadWriteLock {
    return this._lock;
  }

  get workerPool(): WorkerPool | null {
    return this._workerPool;
  }

  setWorkerPool(workerPool: WorkerPool | null): WorkerPool | null {
    this._workerPool = workerPool;
    return this._workerPool;
  }

  initWorkerPool(poolSize?: number, workerUrl?: string): WorkerPool | null {
    if (this._workerPool) {
      return this._workerPool;
    }
    const workerPool = createWorkerPool(poolSize, workerUrl);
    this._workerPool = workerPool || null;
    return this._workerPool;
  }

  destroyWorkerPool(): void {
    if (!this._workerPool) {
      return;
    }
    this._workerPool.destroy();
    this._workerPool = null;
  }

  getSource(useWorker: boolean): WorkerPool | AbstractDB | null {
    if (useWorker && this._workerPool) {
      return this._workerPool;
    }
    return this._activeStore;
  }
}

export function createRuntime() {
  return new AppRuntime();
}
