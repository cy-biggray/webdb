import traverse from '@babel/traverse';
import { parseCode } from '../utils/utils';
import { get } from 'lodash';
import { Set } from 'typescript';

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
const GLOBAL_FUNCTION_MAP = new Map();
GLOBAL_FUNCTION.forEach(fn => GLOBAL_FUNCTION_MAP.set(fn, fn));

// 获取函数名称
function getFunctionName(path) {
  if (path.node.id) {
    return path.node.id.name;
  }
  if (path.parentPath.isVariableDeclarator()) {
    return path.parentPath.node.id.name;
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
function createJsGraph(ast) {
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

  traverse(ast, {
    //  import
    ImportDeclaration(path) {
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
    CallExpression(path) {
      // require
      if (path.node.callee.name === 'require' && path.node.arguments.length) {
        const requiredModule = path.node.arguments[0].value;

        // 检查是否在解构赋值中
        const variableDeclarator = path.findParent(p =>
          p.isVariableDeclarator()
        );
        if (variableDeclarator) {
          // 处理解构赋值
          if (variableDeclarator.id.type === 'ObjectPattern') {
            variableDeclarator.id.properties.forEach(prop => {
              addModule(
                requiredModule,
                ModuleType.REQUIRE,
                false,
                prop.key.name
              );
            });
          }
          // 普通赋值
          else if (variableDeclarator.id.type === 'Identifier') {
            // 完整引用
            addModule(
              requiredModule,
              ModuleType.REQUIRE,
              true,
              variableDeclarator.id.name
            );
          }
        }
      }
      // 函数调用
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && path.node.callee.name) {
        functionsPutDependence(funcName, path.node.callee.name);
      }
    },

    // 动态 import
    Import(path) {
      // todo... 不支持动态import
      // const dynamicImport = path.parent.arguments[0].value;
      // moduleDependencies.dynamicImport = dynamicImport;
    },
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression|ClassMethod|ObjectMethod|FunctionExpression|ObjectProperty':
      {
        enter(path) {
          const funcName = getFunctionName(path);
          if (funcName) {
            currentScopeStack.push(funcName);
            addFunctions(funcName, {
              dependencies: new Set(),
              code: path.toString(), // 提取函数代码
              externalVars: new Set(), // 外部变量依赖
              async: path.node.async, // 是否为异步函数
              generator: path.node.generator // 是否为生成器函数
            });
          }
        },
        exit() {
          currentScopeStack.pop();
        }
      },

    // 装饰器
    Decorator(path) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        const decoratorName = path.node.expression.name;
        functionsPutDependence(funcName, decoratorName);
      }
    },

    // 变量引用
    Identifier(path) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      // todo... 全局声明的变量，在函数内调用会被忽略掉。 解决： 需要先全局拿到变量的名称，然后对比下
      if (funcName && !path.scope.hasBinding(path.node.name)) {
        // 系统方法不考虑
        if (GLOBAL_FUNCTION_MAP.has(path.node.name)) return false;
        const callerName = get(path, 'parent.object.name', '');
        if (callerName && GLOBAL_FUNCTION_MAP.has(callerName)) return false;

        functionsPutExternalVars(funcName, path.node.name);
      }
    },

    // 处理类方法与构造函数
    ClassMethod(path) {
      const className = path.parentPath.node.id.name;
      const methodName = path.node.key.name;
      const fullMethodName = `${className}.${methodName}`;
      currentScopeStack.push(fullMethodName);

      addFunctions(fullMethodName, {
        dependencies: new Set(),
        code: path.toString(),
        externalVars: new Set(),
        async: path.node.async,
        generator: path.node.generator
      });
    },

    // 生成器 yield
    YieldExpression(path) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        functionsPutDependence(funcName, 'yield ' + path.node.argument.name);
      }
    },

    // 异步函数的 await 语句
    AwaitExpression(path) {
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        functionsPutDependence(funcName, 'await ' + path.node.argument.name);
      }
    }
  });

  return codeGraph;
}

// 输出依赖图
function printDependencyGraph(functions) {
  console.log('=== Module Dependencies ===');

  console.log('\n=== Function Dependencies ===');
  for (const [func, details] of Object.entries(functions)) {
    // @ts-ignore
    const deps = [...details.dependencies].join(', ');
    // @ts-ignore
    const extVars = [...details.externalVars].join(', ');
    // @ts-ignore
    // console.log(
    //   `${func}: { dependencies: [${deps}], externalVars: [${extVars}], async: ${details.async}, generator: ${details.generator} }`
    // );
    // @ts-ignore
    console.log(`Code for ${func}:\n${details.code}\n`);
  }
}

function parserJsCode(code: string) {
  // debugger;
  // 解析代码并生成依赖图
  const ast = parseCode(code);
  const graph = createJsGraph(ast);
  // printDependencyGraph(functions);
  return graph;
}
export { createJsGraph, parserJsCode };
