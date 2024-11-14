function isArray(arr) {
  if (!arr) return false;
  return Object.prototype.toString.call(arr) === '[object Array]';
}

const codeStr = {
  code: 'var globalConfig = {};'
};

const exeCode = `
  if(input === 'init config') {
    globalConfig = options;
  }
  function getConfig() {
    return globalConfig;
  }`;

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
