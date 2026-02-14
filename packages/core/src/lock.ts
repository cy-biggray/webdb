/**
 * 读写锁实现
 *
 * 设计原则：
 * 1. 相同类型的可并行操作（如多个 select）可以合并执行
 * 2. 写操作（insert/update/delete）需要独占锁
 * 3. 操作按队列顺序执行，保证数据一致性
 *
 * 示例队列：
 * [
 *   { type: 'select', count: 3, ... },   // 3个select并发执行
 *   { type: 'update', count: 1, ... },   // 等待上面完成后执行
 *   { type: 'select', count: 2, ... },   // 等待 update 完成后执行
 * ]
 */

/** 可以并发执行的操作类型 */
const CONCURRENT_OPERATIONS = new Set(['select']);

/** 锁队列项 */
interface LockItem {
  /** 操作类型 */
  type: string;
  /** 当前等待的操作数 */
  count: number;
  /** 解锁函数 */
  resolve: () => void;
  /** 等待 Promise */
  promise: Promise<void>;
}

/**
 * 读写锁
 * 用于控制数据库操作的并发访问
 */
export default class ReadWriteLock {
  /** 锁队列 */
  private queue: LockItem[] = [];

  /** 当前是否有操作在执行 */
  private isProcessing = false;

  /** 单例实例 */
  private static instance: ReadWriteLock | null = null;

  // eslint-disable-next-line @typescript-eslint/no-empty-function, no-useless-constructor
  private constructor() {
    // 私有构造函数，确保单例模式
  }

  /**
   * 获取锁实例（单例模式）
   */
  static init(): ReadWriteLock {
    if (!ReadWriteLock.instance) {
      ReadWriteLock.instance = new ReadWriteLock();
    }
    return ReadWriteLock.instance;
  }

  /**
   * 创建一个新的锁队列项
   */
  private createLockItem(type: string): LockItem {
    let resolveFunc: () => void;
    const promise = new Promise<void>(resolve => {
      resolveFunc = resolve;
    });

    return {
      type,
      count: 1,
      // @ts-expect-error resolveFunc 在 Promise 构造函数中同步赋值
      resolve: resolveFunc,
      promise
    };
  }

  /**
   * 检查操作是否可以并发执行
   */
  private canRunConcurrently(type: string): boolean {
    return CONCURRENT_OPERATIONS.has(type);
  }

  /**
   * 获取或创建锁队列项
   * 如果最后一个队列项类型相同且可并发，则复用；否则创建新项
   */
  private getOrCreateLockItem(type: string): LockItem {
    const lastItem = this.queue[this.queue.length - 1];

    // 如果队列为空，创建新项
    if (!lastItem) {
      const item = this.createLockItem(type);
      this.queue.push(item);
      return item;
    }

    // 如果最后一项类型相同且可并发，复用该项
    if (lastItem.type === type && this.canRunConcurrently(type)) {
      lastItem.count++;
      return lastItem;
    }

    // 否则创建新项
    const item = this.createLockItem(type);
    this.queue.push(item);
    return item;
  }

  /**
   * 请求锁
   * @param type 操作类型
   * @returns Promise，当获得锁时 resolve
   */
  lock(type: string): Promise<void> {
    if (!type) {
      return Promise.resolve();
    }

    const item = this.getOrCreateLockItem(type);

    // 如果当前没有操作在执行，立即执行
    if (!this.isProcessing) {
      this.isProcessing = true;
      item.resolve();
    }

    return item.promise;
  }

  /**
   * 释放锁
   * @param type 操作类型
   */
  unLock(type: string): void {
    if (!type) return;

    const currentItem = this.queue[0];
    if (!currentItem || currentItem.type !== type) {
      return;
    }

    // 减少当前项的计数
    currentItem.count--;

    // 如果当前项所有操作都完成了，移除并执行下一项
    if (currentItem.count <= 0) {
      this.queue.shift();

      // 如果还有待执行的操作，触发下一项
      if (this.queue.length > 0) {
        this.queue[0].resolve();
      } else {
        this.isProcessing = false;
      }
    }
  }

  /**
   * 清空锁队列
   * 警告：仅在需要重置状态时使用
   */
  clear(): void {
    this.queue = [];
    this.isProcessing = false;
  }

  /**
   * 获取当前队列长度（用于调试）
   */
  get queueLength(): number {
    return this.queue.length;
  }
}

// 导出可并发操作的常量，便于外部配置
export { CONCURRENT_OPERATIONS };
