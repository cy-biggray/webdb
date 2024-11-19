function isArray(arr) {
  if (!arr) return false;
  return Object.prototype.toString.call(arr) === '[object Array]';
}

// 仅现有的编译库是不支持重新定义一个新的方法的。 只能从现有的方法中去实现
// 非必要不修改编译库的代码！！！

const codeStr = {
  code: 'var globalConfig = {};'
};

const exeCode = `
  if(input === 'init config') {
    globalConfig = options;
  }
  function config() {
    return globalConfig;
  };
  function getConfigValue(name) {
    return globalConfig[name] || undefined;
  }
  exports.config = config;
  exports.getConfigValue = getConfigValue;
  
  `;

function insertCode(ast) {
  const globalConfig = Object.assign({}, codeStr);

  const topLevelInitializer = ast.topLevelInitializer;
  if (!topLevelInitializer || !isArray(topLevelInitializer)) {
    ast.topLevelInitializer = [topLevelInitializer, globalConfig].filter(
      Boolean
    );
  } else {
    ast.topLevelInitializer.push(globalConfig);
  }
  ast.initializer.code += exeCode + '\n';
}
function use(config, options) {
  options.format = 'bare';
  config.passes.generate.unshift(insertCode);
}

module.exports = { use };
