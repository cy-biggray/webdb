/**
 * 选择 module -> package
 *
 * tip: 使用前请确认下当下的process.cwd()的值
 */

const { prompt } = require('enquirer');
const {
  message,
  existPath,
  readdir,
  isDir,
  resolve,
  loadYamlFile,
  readJsonFileSync
} = require('./index');

const { STATUS } = require('./constants');

const QUESTION_TYPE = {
  MODULE: 'module', // 选择模块
  INDEPENDENT: 'independent', // 是否是一个独立的完整包(完整包版本不跟随主版本，也不需要更新主版本号。独立发版)
  VISUALIZER: 'visualizer' // 可视化分析试图
};

// message('\n selection build package: \n');

async function createQuestions(rootPath, select) {
  const questionList = [];
  const cbs = [];
  if (!select || !select.length) {
    return { questions: questionList, cbs };
  }
  let questionName = '';
  while ((questionName = select.shift())) {
    switch (questionName) {
      case QUESTION_TYPE.MODULE: {
        const { questions, callback } = await createModuleQuestion(rootPath);
        questionList.push(...questions);
        cbs.push(callback);
        break;
      }
      case QUESTION_TYPE.INDEPENDENT: {
        const { questions, callback } = await createIndependentQuestion(
          rootPath
        );
        questionList.push(...questions);
        cbs.push(callback);
        break;
      }
      case QUESTION_TYPE.VISUALIZER: {
        const { questions, callback } = await createVisualizerQuestion(
          rootPath
        );
        questionList.push(...questions);
        cbs.push(callback);
        break;
      }
    }
  }

  async function createModuleQuestion(rootPath) {
    const dirMap = await readPackageInfo(rootPath);
    if (!Object.keys(dirMap).length) {
      message('No matching module was found', STATUS.WARNING);
      process.exit(0);
    }
    const keys = Object.keys(dirMap);
    const questions = [
      {
        type: 'Select',
        name: 'module',
        message: 'Please select module:',
        choices: function () {
          const names = keys.map(key => {
            return {
              name: key,
              value: { name: key, value: dirMap[key] }
            };
          });
          return names;
        }
      },
      {
        type: 'Select',
        name: 'package',
        messag: function () {
          const module = this.enquirer.answers.module;
          return `Your chose ${module} Please select package:`;
        },
        choices: function () {
          const module = this.enquirer.answers.module;
          const packages = dirMap[module];
          if (!module || !packages) {
            message(`The selected module is not found`, STATUS.ERROR);
            process.exit(1);
          }
          return packages.map(({ name }) => ({
            name,
            value: name
          }));
        }
      }
    ];
    return {
      questions,
      callback: function (answers) {
        const { module, package } = answers || {};
        const options = {
          moduleName: module,
          packageName: package,
          modulePath: resolve(rootPath, module),
          packagePath: resolve(rootPath, module, package)
        };
        return options;
      }
    };
  }
  async function createVisualizerQuestion() {
    const questions = [
      {
        type: 'Confirm',
        name: 'visualizer',
        message: 'Whether to open the visual view?'
      }
    ];
    return {
      questions,
      callback: function (answers) {
        const { visualizer } = answers || {};
        return {
          visualizer
        };
      }
    };
  }
  function createIndependentQuestion() {
    const questions = [
      {
        type: 'Confirm',
        name: 'independent',
        message: 'Is it a separate complete package?'
      }
    ];
    return {
      questions,
      callback: function (answers) {
        const { independent } = answers || {};
        return {
          independent
        };
      }
    };
  }
  return {
    questions: questionList,
    cbs
  };
}

/**
 *
 * @param {*} rootPath default: process.cwd()
 * @param { Array<QUESTION_TYPE> } select default: [QUESTION_TYPE.MODULE]
 * @returns
 */
function normalizeOptions(rootPath, select) {
  if (Array.isArray(rootPath)) {
    return { rootPath: process.cwd(), select: rootPath };
  }
  if (
    !rootPath ||
    Object.prototype.toString.call(rootPath) !== '[object String]'
  ) {
    rootPath = process.cwd();
  }
  if (!select) {
    select = [QUESTION_TYPE.MODULE];
    return { rootPath, select };
  }
  if (Object.prototype.toString.call(rootPath) === '[object String]') {
    select = [select];
    return { rootPath, select };
  }
  if (!Array.isArray(select)) {
    select = [QUESTION_TYPE.MODULE];
  }
  return { rootPath, select };
}

function hasPackage(packagePath = '') {
  if (!packagePath) return false;
  const pkg = resolve(packagePath, 'package.json');
  if (!existPath(pkg)) return false;
  return true;
}

function readPackages(dirPath) {
  const ps = [];
  if (!existPath(dirPath)) return undefined;
  const packageNames = readdir(dirPath);
  if (!packageNames || !packageNames.length) return [];

  for (let index = 0; index < packageNames.length; index++) {
    const name = packageNames[index];
    const pPath = resolve(dirPath, name);
    if (!isDir(pPath)) continue;
    const exist = hasPackage(pPath);
    if (!exist) continue;
    // read package.json file info
    const pckInfo = readJsonFileSync(pPath + '/package.json');
    ps.push({ name, path: pPath, packageInfo: pckInfo });
  }
  return ps;
}

async function readPackageInfo(rootPath = process.cwd()) {
  const packages = loadYamlFile(resolve(rootPath, 'pnpm-workspace.yaml'));
  if (!packages) return {};
  const dirs =
    packages.packages &&
    packages.packages.map(p => {
      const name = p.split('/').shift();
      return {
        path: resolve(rootPath, name),
        name
      };
    });
  if (!dirs) return {};
  const packageMap = {};
  for (let index = 0; index < dirs.length; index++) {
    const { path, name } = dirs[index];
    const packagePaths = readPackages(path);
    if (!packagePaths) continue;
    packageMap[name] = packagePaths;
  }
  return packageMap;
}

async function getModuleTree() {
  const moduleTree = await readPackageInfo();
  if (!moduleTree) return {};
  const map = {};
  for (const moduleName in moduleTree) {
    const packages = moduleTree[moduleName];
    getPackage(packages, moduleName);
  }
  function getPackage(packages = [], moduleName) {
    if (!packages) return [];
    for (let index = 0; index < packages.length; index++) {
      const info = packages[index];
      if (!info) continue;
      const { name } = info || {};
      if (!name) continue;
      map[info.packageInfo.name] = Object.assign({ moduleName }, info);
    }
  }
  return {
    tree: moduleTree,
    map
  };
}

/**
 * param: rootPath,select | select | rootPath
 * @param { Array } rootPath default: process.cwd()
 * @param { Array<QUESTION_TYPE> } select default: [QUESTION_TYPE.MODULE]
 * @returns
 */
async function choose() {
  const { rootPath, select } = normalizeOptions(...arguments);
  const { questions, cbs } = await createQuestions(rootPath, select);
  return prompt(questions)
    .then(answers => {
      const options = {};
      if (!cbs.length) {
        return options;
      }
      for (let index = 0; index < cbs.length; index++) {
        const cb = cbs[index];
        Object.assign(options, cb(answers));
      }

      return options;
    })
    .catch(console.error);
}

module.exports = { choose, readPackageInfo, getModuleTree, QUESTION_TYPE };
