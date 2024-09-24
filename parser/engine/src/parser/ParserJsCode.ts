import * as parser from '@babel/parser';
import traverse from '@babel/traverse';

function parseCode(code: string): parser.ParseResult<File> {
  const ast: parser.ParseResult<_babel_types.File> = parser.parse(code, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript', 'decorators-legacy']
  });
  return ast;
}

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

// 收集函数、类、异步函数、生成器等依赖
function collectDependencies(ast: parser.ParseResult<File>) {
  const functions = {};
  const currentScopeStack: Array<string> = []; // 用于记录当前的作用域栈

  traverse(ast, {
    // 处理 import 语句
    ImportDeclaration(path) {
      debugger;
      const importedModule = path.node.source.value;
      path.node.specifiers.forEach(specifier => {
        moduleDependencies[specifier.local.name] = importedModule;
      });
    },

    // 处理 require 语句
    CallExpression(path) {
      debugger;
      //   // 处理 require 语句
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
              moduleDependencies[prop.key.name] = requiredModule; // 记录解构出来的变量
            });
          }
          // 处理普通赋值
          else if (variableDeclarator.id.type === 'Identifier') {
            moduleDependencies[variableDeclarator.id.name] = requiredModule; // 记录普通赋值
          }
        }

        // const variableName = path.parent.id.name;
        // if (variableName) {
        //   moduleDependencies[variableName] = requiredModule;
        // }
      }
      // 处理函数调用
      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && path.node.callee.name) {
        functions[funcName].dependencies.add(path.node.callee.name);
      }
    },

    // 处理动态 import
    Import(path) {
      debugger;
      const dynamicImport = path.parent.arguments[0].value;
      moduleDependencies.dynamicImport = dynamicImport;
    },

    // 处理函数声明、函数表达式、箭头函数、生成器函数
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression|ClassMethod|ObjectMethod|FunctionExpression|ObjectProperty'(
      path
    ) {
      debugger;
      const funcName = getFunctionName(path);
      if (funcName) {
        currentScopeStack.push(funcName);
        if (!functions[funcName]) {
          functions[funcName] = {
            dependencies: new Set(),
            code: path.toString(), // 提取函数代码
            externalVars: new Set(), // 外部变量依赖
            async: path.node.async, // 是否为异步函数
            generator: path.node.generator // 是否为生成器函数
          };
        }
      }
    },

    // 处理装饰器
    Decorator(path) {
      debugger;

      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        const decoratorName = path.node.expression.name;
        functions[funcName].dependencies.add(decoratorName);
      }
    },

    // 处理变量引用
    Identifier(path) {
      debugger;

      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName && !path.scope.hasBinding(path.node.name)) {
        functions[funcName].externalVars.add(path.node.name);
      }
    },

    // 处理类方法与构造函数
    ClassMethod(path) {
      debugger;

      const className = path.parentPath.node.id.name;
      const methodName = path.node.key.name;
      const fullMethodName = `${className}.${methodName}`;
      currentScopeStack.push(fullMethodName);
      if (!functions[fullMethodName]) {
        functions[fullMethodName] = {
          dependencies: new Set(),
          code: path.toString(),
          externalVars: new Set(),
          async: path.node.async,
          generator: path.node.generator
        };
      }
    },

    // 处理生成器的 yield 语句
    YieldExpression(path) {
      debugger;

      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        functions[funcName].dependencies.add(
          'yield ' + path.node.argument.name
        );
      }
    },

    // 处理异步函数的 await 语句
    AwaitExpression(path) {
      debugger;

      const funcName = currentScopeStack[currentScopeStack.length - 1];
      if (funcName) {
        functions[funcName].dependencies.add(
          'await ' + path.node.argument.name
        );
      }
    },

    // 离开函数作用域时，从作用域栈中移除
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression|ClassMethod':
      {
        exit(path) {
          debugger;
          currentScopeStack.pop();
        }
      }
  });

  return functions;
}

// 输出依赖图
function printDependencyGraph(functions) {
  console.log('=== Module Dependencies ===');
  console.log(moduleDependencies);

  console.log('\n=== Function Dependencies ===');
  for (const [func, details] of Object.entries(functions)) {
    // @ts-ignore
    const deps = [...details.dependencies].join(', ');
    // @ts-ignore
    const extVars = [...details.externalVars].join(', ');
    // @ts-ignore
    console.log(
      `${func}: { dependencies: [${deps}], externalVars: [${extVars}], async: ${details.async}, generator: ${details.generator} }`
    );
    // @ts-ignore
    console.log(`Code for ${func}:\n${details.code}\n`);
  }
}

function parserJsCode(code: string) {
  debugger;
  // 解析代码并生成依赖图
  const ast = parseCode(code);
  const functions = collectDependencies(ast);
  printDependencyGraph(functions);
}
export { parseCode, collectDependencies, parserJsCode };
