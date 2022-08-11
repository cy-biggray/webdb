// eg::
// [
//   { type: 'update', list: ['update'], lockFn: res,p:promise },
//   { type: 'select', list: ['select', 'select'], lockFn: res,p:promise }
//   { type: 'insert', list: ['insert'], lockFn: res,res,p:promise }
//   { type: 'insert', list: ['select'], lockFn: res，res,p:promise }

import { isObject } from '@webdb/shared';

type WaitListMeta = {
  type: string;
  list: Array<string>;
  lockFn: <T>(v?: T) => void;
  p: Promise<unknown>;
};
export default class ReadWriteLock {
  // 非select，一个数组请求,入栈者是select且相邻，则合并。其他加入队列等待
  private lockList: Array<WaitListMeta> = [];
  private isLock = false;
  private promise;
  private static _instance: ReadWriteLock;
  private locFn: <T>(v?: T) => void = <T>(v?: T) => v;
  constructor() {
    this.promise = new Promise(resolve => {
      this.locFn = resolve;
    });
  }

  static getLock() {
    if (this._instance) {
      return this._instance;
    } else {
      this._instance = new ReadWriteLock();
      return this._instance;
    }
  }

  lock(lockName: string) {
    // debugger;
    if (!lockName) {
      return Promise.resolve();
    }
    if (this.isLock) {
      const meta = this._updateQueueListMeta(lockName);
      return meta.p;
    } else {
      const meta = this._updateQueueListMeta(lockName);
      this.isLock = true;
      meta.lockFn(lockName);
      return meta.p || Promise.resolve();
    }
  }

  unLock(lockName: string) {
    if (!lockName || !this._existLockName(lockName)) return Promise.resolve();
    const meta = this.lockList[0];
    // 这个没有做唯一锁，感觉现在不需要区分
    meta.list.pop();
    if (!meta.list.length) {
      this.lockList.shift();
      if (this.lockList.length) this.lockList[0].lockFn();
      this.isLock = false;
    }
  }

  clear() {
    this.lockList = [];
  }

  private _updateQueueListMeta(lockName: string) {
    const currentLock: WaitListMeta | undefined = this.lockList[0];
    let fn: <T>(v: T) => void = <T>(v: T) => v;
    if (!currentLock || !isObject(currentLock)) {
      const p = new Promise(resolve => (fn = resolve));
      const meta = {
        type: lockName,
        list: [lockName.toString()],
        lockFn: fn,
        p
      };
      this.lockList.push(meta);
      return meta;
    }
    if (this.lockList.length === 1) {
      if (currentLock.type === lockName && lockName === 'select') {
        currentLock.list.push(lockName);
        return currentLock;
      } else {
        const p = new Promise(resolve => (fn = resolve));
        const meta = {
          type: lockName,
          list: [lockName.toString()],
          lockFn: fn,
          p
        };
        this.lockList.push(meta);
        return meta;
      }
    }

    const lastLock = this.lockList[this.lockList.length - 1];
    if (lastLock.type === lockName && lockName === 'select') {
      lastLock.list.push(lockName);
      return lastLock;
    } else {
      const p = new Promise(resolve => (fn = resolve));
      const meta = {
        type: lockName,
        list: [lockName.toString()],
        lockFn: fn,
        p
      };
      this.lockList.push(meta);
      return meta;
    }
  }

  _existLockName(lockName: string) {
    if (!this.lockList.length) return false;
    return this.lockList[0].type === lockName;
  }
}
