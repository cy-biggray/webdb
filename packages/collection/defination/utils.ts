import { Table } from '@webdb/core';
export const diffStore = <T>(table: T, list: Array<any>): T | undefined => {
  /**
   *  判断数据结构是否一致
   * 方案一：
   * 1. 如果老的数据结构中，在新的数据结构中不存在或者不一样，则删除，
   * 2. 如果新的数据结构中，不存在老的数据结构，则添加
   *
   * 方案二：
   * 1. 硬性的先拷贝所有的老的数据，
   * 2. 删除整个老的数据结构
   * 3. 添加新的数据结构
   * 4. 将老的数据放进新的数据结构中
   */
  console.log('lxh---diffStore:::', table, list);
  // todo... 此时这儿先默认返回新的数据结构(因为现在还没有想好怎么去找已存在的数据索引)
  return table;
};
