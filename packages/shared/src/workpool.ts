import MethodWorker from 'webworker::@dswda/collection';
import { PromiseResolve, PromiseReject, promise } from './promise';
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
type QueueTask = {
  task: WorkerTask;
  resolve: (value: unknown) => void;
  reject: PromiseReject;
};

export class WorkerPool {
  private workers: Array<Worker> = [];
  private idleWorkers: Array<Worker> = [];
  private ongoingTasks: Map<Worker, QueueTask> = new Map();
  private taskQueue: Array<QueueTask> = [];
  workerUrl: string | undefined;

  constructor(private maxSize = DEFAULT_MAX_SIZE, workerUrl?: string) {
    this.init();
    this.workerUrl = workerUrl;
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
        ongoingTask.resolve(e.data);
        recycling();
      };
      worker.onerror = error => {
        if (!this.ongoingTasks.size) {
          // 代码内部错误引起的。 eg: 打包后的代码依赖顺序错误导致的代码运行时报错
          return;
        }
        const ongoingTask = this.ongoingTasks.get(worker);
        if (!ongoingTask) {
          return;
        }
        ongoingTask.reject(error);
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

  send<TResult = unknown>(task: WorkerTask): Promise<TResult> {
    return promise<TResult>((resolve, reject) => {
      this.taskQueue.push({
        task,
        resolve: resolve as (value: unknown) => void,
        reject
      });
      this.processTaskQueue();
    });
  }
}

export let workerPool: WorkerPool | undefined;
export function initWorker(pool = DEFAULT_MAX_SIZE, url?: string) {
  if (!supportWorkers()) return;
  if (workerPool) return workerPool;
  return (workerPool = new WorkerPool(pool, url));
}
