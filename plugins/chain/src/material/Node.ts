import { MaterialContainerData, MaterialReturn } from '@dswda/types';

export class Node {
  child: Set<string> = new Set([]);
  constructor(public options: MaterialReturn) {
    if (this.options.child) {
      this.child = new Set(this.options.child);
    }
  }

  get name() {
    return this.options.node;
  }

  has(nodeName: string) {
    return this.options.node === nodeName;
  }

  get value() {
    return this.options;
  }

  isIndependent() {
    return !!this.options.independent;
  }

  get source() {
    return this.options.source;
  }

  set source(source: any) {
    this.options.source = source;
  }

  hasChild(childName: string) {
    if (!childName) return false;
    return this.child.has(childName);
  }

  push(node: Node) {
    if (!this.options.push) {
      return false;
    }
    if (!this.hasChild(node.name)) {
      return false;
    }
    return this.options.push.call(this.options.source, node);
  }
}

class NodeQueue {
  protected nodeQueue: Array<Node> = [];
  activeNode: Node | undefined;
  constructor(rootNode?: Node) {
    if (rootNode) {
      this.nodeQueue.push(rootNode);
    }
  }

  get length() {
    return this.nodeQueue.length;
  }

  findParent(keyword: string) {
    if (!keyword) return undefined;
    if (!this.activeNode) {
      return false;
    }
    if (this.activeNode.hasChild(keyword)) {
      return this.activeNode;
    }
    let findNode: Node | undefined;
    while ((findNode = this.nodeQueue.pop())) {
      if (findNode.hasChild(keyword)) {
        this.activeNode = findNode;
        return findNode;
      }
    }
    return undefined;
  }

  clean() {
    this.nodeQueue = [];
    return this;
  }

  initValue(type: MaterialContainerData) {
    if (type === MaterialContainerData.ARRAY) {
      return [];
    }
    return {};
  }

  push(nodeOptions: MaterialReturn) {
    const node = new Node(nodeOptions);
    this.nodeQueue.push(node);
    this.activeNode = node;
  }

  put() {
    const node = this.nodeQueue.pop();
    this.activeNode = node || undefined;
    return node;
  }

  shift() {
    const node = this.nodeQueue.shift();
    this.activeNode = node || undefined;
    return node;
  }

  putNode(nodeName: string) {
    let node: Node | undefined;
    while ((node = this.nodeQueue.pop())) {
      if (node.has(nodeName)) {
        this.activeNode = node;
        return false;
      }
    }
    return false;
  }

  find(nodeName: string) {
    if (!nodeName) return false;
    return this.nodeQueue.findIndex(node => node.has(nodeName)) > -1;
  }
}

let nodeQueue: NodeQueue;

function createNodeQueue() {
  if (nodeQueue) {
    return nodeQueue;
  }
  nodeQueue = new NodeQueue();
  return nodeQueue;
}

export { createNodeQueue };
export default NodeQueue;
