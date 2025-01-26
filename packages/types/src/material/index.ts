export enum MaterialContainerData {
  OBJECYT,
  ARRAY
}

export type MaterialReturn = {
  node: string; // 节点名称
  independent?: boolean; // 是否是一个独立单元
  container?: MaterialContainerData; // 独立单元容器的数据类型
  parent?: string; // 当前独立单元是否有父级独立单元
  keyword?: string; // 独立单元关键字
  source: any; // 数据源信息
  child?: Array<string>; // 子节点
};
