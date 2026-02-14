/** @public */
export enum MaterialContainerData {
  OBJECT,
  ARRAY
}

/** @public */
export type MaterialPush = {
  bivarianceHack(...args: Array<unknown>): unknown;
}['bivarianceHack'];

/** @public */
export type MaterialReturn<S = unknown, P = MaterialPush> = {
  node: string; // 节点名称
  independent?: boolean; // 是否是一个独立单元
  source: S; // 数据源信息
  child?: Array<string>; // 子节点key
  push?: P; // 添加子节点的方法
};
