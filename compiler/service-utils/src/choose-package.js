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

// message('\n selection build package: \n');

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

async function choose(rootPath = process.cwd()) {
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
  return prompt(questions)
    .then(answers => {
      const { module, package } = answers || {};
      const options = {
        moduleName: module,
        packageName: package,
        modulePath: resolve(rootPath, module),
        packagePath: resolve(rootPath, module, package)
      };
      return options;
    })
    .catch(console.error);
}

module.exports = { choose, readPackageInfo, getModuleTree };
