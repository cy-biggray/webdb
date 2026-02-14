import traverse from '@babel/traverse';
import {
  File,
  Node,
  VariableDeclarator,
  FunctionDeclaration,
  FunctionExpression,
  ArrowFunctionExpression,
  ClassMethod,
  ObjectMethod,
  ObjectProperty,
  CallExpression,
  ImportDeclaration,
  Decorator,
  Identifier,
  YieldExpression,
  AwaitExpression,
  ObjectPattern,
  StringLiteral,
  isIdentifier,
  isObjectPattern,
  isObjectProperty,
  isStringLiteral
} from '@babel/types';
import { parseCode } from '../utils/utils';
import { get } from 'lodash';
// 使用 JavaScript 原生 Set，不需要从 typescript 导入

export enum ModuleType {
  MODULE = 'module',
  REQUIRE = 'require'
}
export type ModuleDependence = {
  type: ModuleType;
  default: boolean;
  name: string;
};

const GLOBAL_FUNCTION = ['console'];
const GLOBAL_FUNCTION_MAP = new Map<string, string>();
GLOBAL_FUNCTION.forEach(fn => GLOBAL_FUNCTION_MAP.set(fn, fn));

type BabelScope = {
  hasBinding(name: string): boolean;
};
type BabelPath<TNode extends Node = Node> = {
  node: TNode;
  parentPath: BabelPath<Node>;
  scope: BabelScope;
  toString(): string;
  isVariableDeclarator(): boolean;
  isClassDeclaration(): boolean;
  isClassExpression(): boolean;
  isFunctionDeclaration(): boolean;
  isFunctionExpression(): boolean;
  findParent(
    predicate: (path: BabelPath<Node>) => boolean
  ): BabelPath<Node> | null;
};
type FunctionScopePath = BabelPath<
  | FunctionDeclaration
  | FunctionExpression
  | ArrowFunctionExpression
  | ClassMethod
  | ObjectMethod
  | ObjectProperty
>;

function getVariableDeclaratorName(
  path: BabelPath<VariableDeclarator> | null
): string | null {
  if (!path) return null;
  return isIdentifier(path.node.id) ? path.node.id.name : null;
}

function isVariableDeclaratorPath(
  path: BabelPath<Node>
): path is BabelPath<VariableDeclarator> {
  return path.isVariableDeclarator();
}

function isObjectPatternNode(node: Node): node is ObjectPattern {
  return isObjectPattern(node);
}

function isStringLiteralNode(node: Node): node is StringLiteral {
  return isStringLiteral(node);
}

function createFunctionMeta(path: FunctionScopePath) {
  const node = path.node;
  return {
    dependencies: new Set<string | void>(),
    code: path.toString(),
    externalVars: new Set<string | void>(),
    async: 'async' in node ? !!node.async : false,
    generator: 'generator' in node ? !!node.generator : false
  };
}

// 获取函数名称
function getFunctionName(path: FunctionScopePath) {
  if (
    (path.isFunctionDeclaration() || path.isFunctionExpression()) &&
    'id' in path.node &&
    path.node.id &&
    isIdentifier(path.node.id)
  ) {
    return path.node.id.name;
  }
  const variableDeclarator = path.findParent(parentPath =>
    isVariableDeclaratorPath(parentPath)
  );
  if (variableDeclarator && isVariableDeclaratorPath(variableDeclarator)) {
    return getVariableDeclaratorName(variableDeclarator);
  }
  return null;
}

// 模块引用
// const moduleDependencies = [];

export enum FunctionReferenceExternalDataModel {
  INTERNAL = 'internal',
  IMPORT = 'import',
  REQUIRE = 'require'
}
export type FunctionReferenceExternalDataField = Record<
  string,
  { default: boolean }
>;
export type FunctionReferenceExternalData = {
  model: FunctionReferenceExternalDataModel;
  code: string;
  field?: Array<FunctionReferenceExternalDataField>;
};

export type FunctionMeta = {
  // dependencies: Set<FunctionReferenceExternalData>;
  dependencies: Set<string | void>;
  code: string;
  // externalVars: Set<FunctionReferenceExternalData>;
  externalVars: Set<string | void>; // 外部变量依赖
  async: boolean; // 是否为异步函数
  generator: boolean; // 是否为生成器函数
};
export type CodeGraph = Map<string, FunctionMeta>;
// 收集函数、类、异步函数、生成器等依赖
function createJsGraph(ast: File) {
  const codeGraph: CodeGraph = new Map();
  const currentScopeStack: Array<string> = []; // 用于记录当前的作用域栈
  const moduleDependencies: Map<string, Array<ModuleDependence>> = new Map();
  function addModule(
    moduleName: string,
    type: ModuleType,
    isDefault: boolean,
    name: string
  ) {
    if (!moduleName) return false;
    let modu: Array<ModuleDependence> | undefined;
    if ((modu = moduleDependencies.get(moduleName))) {
      modu.push({ type, default: isDefault, name });
    } else {
      moduleDependencies.set(moduleName, [{ type, default: isDefault, name }]);
    }
  }

  function addFunctions(fn: string, fm: FunctionMeta) {
    if (codeGraph.has(fn)) return false;
    codeGraph.set(fn, fm);
  }

  function functionsPutDependence(fn: string, depName: string) {
    if (!depName || !fn) return false;
    const fm = codeGraph.get(fn);
    if (!fm) return false;
    fm.dependencies.add(depName);
  }

  function functionsPutExternalVars(fn: string, valName: string) {
    if (!valName || !fn) return false;
    const fm = codeGraph.get(fn);
    if (!fm) return false;
    fm.externalVars.add(valName);
  }

  const visitor = {
    //  import
    ImportDeclaration(path: BabelPath<ImportDeclaration>) {
      const importedModule: string = path.node.source.value;
      path.node.specifiers.forEach(specifier => {
        addModule(
          importedModule,
          ModuleType.MODULE,
          false,
          specifier.local.name
        );
      });
    },
    //  require
    CallExpression(path: BabelPath<CallExpression>) {
      const firstArgument = path.node.arguments[0];
      if (
        isIdentifier(path.node.callee, { name: 'require' }) &&
        firstArgument &&
        isStringLiteralNode(firstArgument)
      ) {
        const requiredModule = firstArgument.value;

        const variableDeclarator = path.findParent(parentPath =>
          isVariableDeclaratorPath(parentPath)
        );
        if (
          variableDeclarator &&
          isVariableDeclaratorPath(variableDeclarator)
        ) {
          if (isObjectPatternNode(variableDeclarator.node.id)) {
            variableDeclarator.node.id.properties.forEach(prop => {
              if (!isObjectProperty(prop) || !isIdentifier(prop.key)) {
                return;
              }
              addModule(
                requiredModule,
                ModuleType.REQUIRE,
                false,
                prop.key.name
              );
            });
          } else if (isIdentifier(variableDeclarator.node.id)) {
            addModule(
              requiredModule,
              ModuleType.REQUIRE,
              true,
              variableDeclarator.node.id.name
            );
          }
        }
      }
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && isIdentifier(path.node.callee)) {
        functionsPutDependence(funcName, path.node.callee.name);
      }
    },

    // 动态 import
    Import() {
      //  不支持动态import
      // const dynamicImport = path.parent.arguments[0].value;
      // moduleDependencies.dynamicImport = dynamicImport;
    },
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression|ClassMethod|ObjectMethod|FunctionExpression|ObjectProperty':
      {
        enter(path: FunctionScopePath) {
          const funcName = getFunctionName(path);
          if (funcName) {
            currentScopeStack.push(funcName);
            addFunctions(funcName, createFunctionMeta(path));
          }
        },
        exit() {
          currentScopeStack.pop();
        }
      },

    // 装饰器
    Decorator(path: BabelPath<Decorator>) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        const decoratorName = isIdentifier(path.node.expression)
          ? path.node.expression.name
          : '';
        functionsPutDependence(funcName, decoratorName);
      }
    },

    // 变量引用
    Identifier(path: BabelPath<Identifier>) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && !path.scope.hasBinding(path.node.name)) {
        if (GLOBAL_FUNCTION_MAP.has(path.node.name)) return false;
        const callerName = get(path, 'parent.object.name', '');
        if (callerName && GLOBAL_FUNCTION_MAP.has(callerName)) return false;

        functionsPutExternalVars(funcName, path.node.name);
      }
    },

    // 处理类方法与构造函数
    ClassMethod(path: BabelPath<ClassMethod>) {
      const classParent = path.findParent(
        parentPath =>
          parentPath.isClassDeclaration() || parentPath.isClassExpression()
      );
      const className =
        classParent &&
        'id' in classParent.node &&
        classParent.node.id &&
        isIdentifier(classParent.node.id)
          ? classParent.node.id.name
          : '';
      const methodName = isIdentifier(path.node.key) ? path.node.key.name : '';
      if (!className || !methodName) {
        return;
      }
      const fullMethodName = `${className}.${methodName}`;
      currentScopeStack.push(fullMethodName);

      addFunctions(fullMethodName, createFunctionMeta(path));
    },

    // 生成器 yield
    YieldExpression(path: BabelPath<YieldExpression>) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && path.node.argument && isIdentifier(path.node.argument)) {
        functionsPutDependence(funcName, 'yield ' + path.node.argument.name);
      }
    },

    // 异步函数的 await 语句
    AwaitExpression(path: BabelPath<AwaitExpression>) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && isIdentifier(path.node.argument)) {
        functionsPutDependence(funcName, 'await ' + path.node.argument.name);
      }
    }
  };
  traverse(ast, visitor);

  return codeGraph;
}

function parserJsCode(code: string) {
  const ast = parseCode(code);
  const graph = createJsGraph(ast);
  return graph;
}
export { createJsGraph, parserJsCode };
