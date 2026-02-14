import { MaterialReturn } from '@dswda/types';
import * as material from './material';
import NodeQueue, { Node, readNodeSource } from './material/Node';

type MaterialModule = typeof material;
type MaterialMethodName = {
  [K in keyof MaterialModule]: MaterialModule[K] extends (
    ...args: infer _TArgs
  ) => MaterialReturn
    ? K
    : never;
}[keyof MaterialModule];

type MaterialMethodMap = Pick<MaterialModule, MaterialMethodName>;

function isMaterialMethodName(
  methodName: string
): methodName is MaterialMethodName {
  const method = (material as Record<string, unknown>)[methodName];
  return typeof method === 'function';
}

function getMaterialMethod<K extends MaterialMethodName>(
  methodName: K
): MaterialMethodMap[K] {
  return material[methodName] as MaterialMethodMap[K];
}

function registerMaterialMethod<K extends MaterialMethodName>(
  target: ChainStore,
  method: K
) {
  const materialMethod = getMaterialMethod(method) as (
    ...args: Parameters<MaterialMethodMap[K]>
  ) => MaterialReturn;
  target[method] = (...args: Parameters<MaterialMethodMap[K]>) => {
    const value = materialMethod(...args);
    target.sourceStack.push(value);
    return target;
  };
}

/** @public */
class ChainStore {
  protected shorthands: Array<string> = [];
  sourceStack: NodeQueue;

  // eslint-disable-next-line no-undef
  [key: string]: unknown;
  constructor(public rootNode: Node) {
    this.sourceStack = new NodeQueue();
  }

  //  finally param
  view<T = unknown>(): T {
    // cover
    return readNodeSource<T>(this.rootNode);
  }

  extend(methods: ReadonlyArray<string>) {
    this.shorthands = [...methods];
    methods.forEach(method => {
      if (!isMaterialMethodName(method)) return;
      registerMaterialMethod(this, method);
    });
  }

  assembleOptions() {
    if (!this.sourceStack.length) {
      return this;
    }
    const independentStack: Array<Node> = [];
    const rootNode = this.rootNode;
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
      const targetNode = activeNode || rootNode;
      if (!targetNode) {
        return false;
      }
      if (!targetNode.hasChild(node.name)) {
        return false;
      }
      targetNode.push(node);
    }
    if (independentStack.length) {
      this.rootNode.push(independentStack[0]);
    }
    return this;
  }
}

export default ChainStore;
