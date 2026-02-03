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

type Task = [any, PromiseResolve, PromiseReject];

export class WorkerPool {
  private workers: Array<Worker> = [];
  private idleWorkers: Array<Worker> = [];
  private ongoingTasks: Map<Worker, any> = new Map();
  private taskQueue: Array<Task> = [];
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
      const recycling = (task: any) => {
        this.recycleWorker(worker);
        this.ongoingTasks.delete(task);
        this.processTaskQueue();
      };

      worker.onmessage = e => {
        const { resolve, task } = this.ongoingTasks.get(worker);
        resolve && resolve(e.data);
        recycling(task);
      };
      worker.onerror = error => {
        if (!this.ongoingTasks.size) {
          // 代码内部错误引起的。 eg: 打包后的代码依赖顺序错误导致的代码运行时报错
          return;
        }
        const { reject, task } = this.ongoingTasks.get(worker);
        reject(error);
        recycling(task);
      };
    }
  }

  processTaskQueue() {
    while (this.taskQueue.length > 0 && this.idleWorkers.length > 0) {
      // 修复：解构时包含 reject
      const [task, resolve, reject] = this.taskQueue.shift()!;
      const worker = this.idleWorkers.shift()!;
      this.ongoingTasks.set(worker!, { task, resolve, reject });
      worker.postMessage(task);
    }
  }

  send(task: any) {
    return promise((resolve, reject) => {
      this.taskQueue.push([task, resolve, reject]);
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
