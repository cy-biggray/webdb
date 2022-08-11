// import WebWorker from 'web-worker:./worker.ts';
import WebWorker from '@webdb/core/src/worker';

enum WORK_STATUS {
  'IDLE' = 1,
  'BUSY' = 2
}
// 返回的状态
export enum ReturnStatus {
  NROMAL = 0,
  WAIT = 1
}

const DEFAULT_MAX_SIZE = 2;

type WorkMeta = {
  worker: object;
  status: WORK_STATUS;
};

export class WorkPool {
  private workers: Array<WorkMeta> = [];
  private status: WORK_STATUS = WORK_STATUS.IDLE;
  private blockRequestQueue: Array<(v: unknown) => any> = [];
  workUrl: string | undefined;

  constructor(private maxSize = DEFAULT_MAX_SIZE, private url?: string) {
    this.init();
  }

  private get workList() {
    return this.workers.length;
  }

  private get queueList() {
    return this.blockRequestQueue.length;
  }

  init() {
    for (let index = 0; index < this.maxSize; index++) {
      this.workers.push({
        worker: this.url ? new Worker(this.url) : new WebWorker(),
        status: WORK_STATUS.IDLE
      });
    }
  }

  updateWorkStatus() {
    let sum = 0;
    for (let index = 0; index < this.workList; index++) {
      const work = this.workers[index];
      work.status === WORK_STATUS.BUSY && sum++;
    }
    this.status = sum === this.workList ? WORK_STATUS.BUSY : WORK_STATUS.IDLE;
  }

  assign() {
    if (this.status === WORK_STATUS.BUSY) {
      let res: (value?: unknown) => void = v => v;
      const promise = new Promise(resolve => {
        res = resolve;
      });
      this.blockRequestQueue.push(res);
      return {
        type: ReturnStatus.WAIT,
        handle: promise
      };
    } else {
      for (let index = 0; index < this.workList; index++) {
        const work = this.workers[index];
        if (work.status === WORK_STATUS.IDLE) {
          work.status = WORK_STATUS.BUSY;
          this.updateWorkStatus();
          return {
            type: ReturnStatus.NROMAL,
            work: work.worker,
            index
          };
        }
      }
    }
  }

  release(index: number) {
    this.workers[index].status = WORK_STATUS.IDLE;
    if (this.blockRequestQueue.length) {
      // @ts-ignore 必须给一个v？ 调试时再说
      this.blockRequestQueue.shift()!();
    }
    this.status = WORK_STATUS.IDLE;
  }
}
