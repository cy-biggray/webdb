import { MaterialReturn } from '@dswda/types';
import * as material from './material';
import NodeQueue, { Node } from './material/Node';

function checkFunction(methodName: string): boolean {
  const method = (material as any)[methodName];
  return typeof method === 'function';
}

/** @public */
class ChainStore {
  protected shorthands: Array<string> = [];
  sourceStack: NodeQueue;

  // eslint-disable-next-line no-undef
  [key: string]: any;
  constructor(public rootNode: Node) {
    this.sourceStack = new NodeQueue();
  }

  //  finally param
  view() {
    // cover
    return this.rootNode.source;
  }

  extend(methods: Array<string>) {
    this.shorthands = methods;
    methods.forEach((method: string) => {
      if (checkFunction(method)) {
        this[method] = (...args: Array<any>) => {
          const value: MaterialReturn = (material as any)[method](...args);
          this.sourceStack.push(value);
          return this;
        };
      }
    });
  }

  assembleOptions() {
    if (!this.sourceStack.length) {
      return this;
    }
    const independentStack: Array<Node> = [];
    let activeNode: Node | undefined;
    let materialNode: Node | undefined;
    while ((materialNode = this.sourceStack.shift())) {
      if (!materialNode.isIndependent()) {
        addNode(materialNode);
        continue;
      }
      if (!activeNode) {
        // 第一个node节点， 直接push
        independentStack.push(materialNode);
        activeNode = materialNode;
        continue;
      }

      if (activeNode.hasChild(materialNode.name)) {
        addNode(materialNode);
        independentStack.push(materialNode);
        activeNode = materialNode;
        continue;
      }

      // 不是activeNode的子节点，寻找父节点
      const parentNode = findParentNode(materialNode);
      if (parentNode) {
        addNode(materialNode);
        independentStack.push(materialNode);
        activeNode = materialNode;
        continue;
      }
      this.rootNode.push(activeNode);
      independentStack.push(materialNode);
      activeNode = materialNode;
      continue;
    }
    function findParentNode(node: Node) {
      let parentNode = null;
      while ((parentNode = independentStack.pop())) {
        activeNode = parentNode;
        if (parentNode.hasChild(node.name)) {
          independentStack.push(parentNode);
          return parentNode;
        }
      }
      return parentNode;
    }
    function addNode(node: Node) {
      if (!activeNode) {
        return false;
      }
      if (!activeNode.hasChild(node.name)) {
        return false;
      }
      activeNode.push(node);
    }
    if (independentStack.length) {
      this.rootNode.push(independentStack[0]);
    }
    return this;
  }
}

export default ChainStore;
