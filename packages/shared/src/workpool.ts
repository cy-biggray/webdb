import MethodWorker from 'webworker::@dswda/core';
import { PromiseReject, promise } from './promise';
import { supportWorkers } from './utils';

export const DEFAULT_MAX_SIZE = 1;

function WorkerFactory(workerUrl?: string): Worker {
  if (workerUrl) {
    return new Worker(workerUrl);
  }
  const worker: Worker = new MethodWorker();
  return worker;
}

type WorkerTask = unknown;
type WorkerRequest = {
  id: number;
  type: string;
  data: unknown;
  store?: string;
};
type WorkerResponseSuccess<TResult = unknown> = {
  id: number;
  ok: true;
  result: TResult;
};
type WorkerResponseError = {
  id: number;
  ok: false;
  error: unknown;
};
type WorkerResponse<TResult = unknown> =
  | WorkerResponseSuccess<TResult>
  | WorkerResponseError;
type QueueTask = {
  task: WorkerRequest;
  resolve: (value: unknown) => void;
  reject: PromiseReject;
};

export class WorkerPool {
  private workers: Array<Worker> = [];
  private idleWorkers: Array<Worker> = [];
  private ongoingTasks: Map<Worker, QueueTask> = new Map();
  private taskQueue: Array<QueueTask> = [];
  private requestId = 0;
  workerUrl: string | undefined;

  constructor(private maxSize = DEFAULT_MAX_SIZE, workerUrl?: string) {
    this.workerUrl = workerUrl;
    this.init();
  }

  get idleWorkerLength() {
    return this.idleWorkers.length;
  }

  get overload() {
    return !this.idleWorkers.length;
  }

  get taskList() {
    return !this.taskQueue.length;
  }

  init() {
    for (let index = 0; index < this.maxSize; index++) {
      this.createWorker();
    }
    this.listener();
  }

  createWorker() {
    const worker = WorkerFactory(this.workerUrl);
    if (!worker) {
      throw new Error('Failed to create worker instance');
    }
    this.workers.push(worker);
    this.idleWorkers.push(worker);
  }

  recycleWorker(worker: Worker) {
    if (!this.idleWorkers.includes(worker)) {
      this.idleWorkers.push(worker);
    }
  }

  destroy() {
    this.workers.forEach(worker => {
      if (worker) {
        worker.terminate();
      }
    });
    this.workers = [];
    this.idleWorkers = [];
    this.taskQueue = [];
  }

  listener() {
    for (let index = 0; index < this.workers.length; index++) {
      const worker = this.workers[index];
      const recycling = () => {
        this.recycleWorker(worker);
        this.ongoingTasks.delete(worker);
        this.processTaskQueue();
      };

      worker.onmessage = e => {
        const ongoingTask = this.ongoingTasks.get(worker);
        if (!ongoingTask) {
          return;
        }
        const response = this.normalizeResponse(e.data, ongoingTask.task.id);
        if (!response.ok) {
          ongoingTask.reject(response.error);
          recycling();
          return;
        }
        ongoingTask.resolve(response.result);
        recycling();
      };
      worker.onerror = error => {
        if (!this.ongoingTasks.size) {
          return;
        }
        const ongoingTask = this.ongoingTasks.get(worker);
        if (!ongoingTask) {
          return;
        }
        ongoingTask.reject(this.normalizeWorkerError(error));
        recycling();
      };
    }
  }

  processTaskQueue() {
    while (this.taskQueue.length > 0 && this.idleWorkers.length > 0) {
      const currentTask = this.taskQueue.shift()!;
      const worker = this.idleWorkers.shift()!;
      this.ongoingTasks.set(worker, currentTask);
      worker.postMessage(currentTask.task);
    }
  }

  private createRequest(task: WorkerTask): WorkerRequest {
    const nextId = ++this.requestId;
    if (!task || typeof task !== 'object') {
      return {
        id: nextId,
        type: 'unknown',
        data: task
      };
    }
    const candidate = task as {
      id?: number;
      type?: string;
      data?: unknown;
      store?: string;
    };
    return {
      id: typeof candidate.id === 'number' ? candidate.id : nextId,
      type: candidate.type || 'unknown',
      data: candidate.data,
      store: candidate.store
    };
  }

  private normalizeResponse(
    payload: unknown,
    requestId: number
  ): WorkerResponse {
    if (
      payload &&
      typeof payload === 'object' &&
      'ok' in payload &&
      'id' in payload
    ) {
      const response = payload as WorkerResponse;
      if (response.id !== requestId) {
        return {
          id: requestId,
          ok: false,
          error: new Error('Worker response id mismatch')
        };
      }
      return response;
    }
    return {
      id: requestId,
      ok: true,
      result: payload
    };
  }

  private normalizeWorkerError(error: unknown) {
    if (!error || typeof error !== 'object') {
      return error;
    }
    const target = error as {
      message?: string;
      filename?: string;
      lineno?: number;
      colno?: number;
      error?: unknown;
    };
    return {
      message: target.message,
      filename: target.filename,
      lineno: target.lineno,
      colno: target.colno,
      error: target.error
    };
  }

  send<TResult = unknown>(task: WorkerTask): Promise<TResult> {
    return promise<TResult>((resolve, reject) => {
      this.taskQueue.push({
        task: this.createRequest(task),
        resolve: resolve as (value: unknown) => void,
        reject
      });
      this.processTaskQueue();
    });
  }
}

export let workerPool: WorkerPool | undefined;
export function createWorkerPool(pool = DEFAULT_MAX_SIZE, url?: string) {
  if (!supportWorkers()) return;
  return new WorkerPool(pool, url);
}

export function initWorker(pool = DEFAULT_MAX_SIZE, url?: string) {
  if (workerPool) return workerPool;
  const nextWorkerPool = createWorkerPool(pool, url);
  if (!nextWorkerPool) {
    return;
  }
  return (workerPool = nextWorkerPool);
}
