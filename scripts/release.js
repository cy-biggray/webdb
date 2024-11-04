const minimist = require('minimist');
const { prompt } = require('enquirer');
const { DEFAULT_BUILD_MODULE } = require('./constants');
const semver = require('semver');
const {
  resolve,
  write,
  log,
  existPath,
  readJsonFile,
  exec,
  changeDirectory,
  findModuleSource
} = require('./utils');
const chalk = require('chalk');
const { readPackageInfo } = require('@dswda/service-utils/choose');
const { message } = require('@dswda/service-utils');
const { STATUS } = require('@dswda/service-utils/constants');
const args = minimist(process.argv.slice(2));
const list = args._;
let inputVersion = list[0];
const skipBuild = args.skipBuild;
const curVersion = require('../package.json').version;

const preId =
  args.preid ||
  (semver.prerelease(curVersion) && semver.prerelease(curVersion)[0]);

const versionInCrements = [
  'patch',
  'minor',
  'major',
  ...(preId ? ['prepatch', 'preminor', 'premajor', 'prerelease'] : [])
];

const inc = i => semver.inc(curVersion, i, preId);
// eslint-disable-next-line no-useless-escape
const depReg = /^\^?\@dswda/im;

let m = args.m;
if (m) {
  m = m.split(',');
} else {
  m = [DEFAULT_BUILD_MODULE];
}

// 模块
let moduleInfo = { tree: null, map: null };

function getModulePackages(moduleName) {
  const modulePath = resolve(__dirname, `../${moduleName}`);
  const modulePackage = args[moduleName];
  if (!modulePackage) {
    return findModuleSource(moduleName);
  }
  return { source: modulePackage.split(','), path: modulePath };
}

function createReleaseList() {
  return versionInCrements
    .map(v => {
      const value = `${v} (${inc(v)})`;
      return value;
    })
    .concat(['custom']);
}

async function chooseVersion() {
  message('\n select version');
  let selectVersion;
  const { release } = await prompt({
    type: 'select',
    name: 'release',
    message: 'select release type',
    choices: createReleaseList()
  });
  if (release === 'custom') {
    const { version } = await prompt({
      type: 'input',
      name: 'version',
      message: 'input custom version',
      initial: curVersion
    });
    selectVersion = version;
  } else {
    selectVersion = release.match(/\((.*)\)/)[1];
  }

  const { yes } = await prompt({
    type: 'confirm',
    name: 'yes',
    message: `releasing v${selectVersion}. confirm?`,
    initial: true
  });
  if (!yes) {
    process.exit(-1);
  }
  return selectVersion;
}

function checkDepVersion(depName = '', version) {
  if (!depName) return '';
  if (!depReg.test(depName)) return '';
  const moduleMap = moduleInfo.map;
  if (!moduleMap) return '';
  const info = moduleMap[depName];
  if (!info) {
    message(`No ${depName} package infomation found`, STATUS.ERROR);
    process.exit(1);
  }

  // packages下的包版本号跟随主包一起升级
  // 其他的子包使用他们的package.json下的版本号
  // 第三方的包不处理
  if (info.moduleName === 'packages') return version;
  const packageInfo = info.packageInfo;
  if (!packageInfo) {
    message(`No ${depName} package package infomation found`, STATUS.ERROR);
    process.exit(1);
  }
  // independent
  return packageInfo.version;
}

function updateDeps(pkg, deps, version) {
  if (!pkg || !version) return false;
  if (!Array.isArray(deps)) {
    deps = [deps];
  }
  for (let index = 0; index < deps.length; index++) {
    const dep = deps[index];
    const depContent = pkg[dep];
    if (!depContent) continue;
    for (const key in depContent) {
      // if (depReg.test(key)) {
      const checkVersion = checkDepVersion(key, version);
      if (checkVersion) {
        log(
          chalk.yellow(`${pkg.name} -> ${depContent[key]} -> ${checkVersion}`)
        );
        depContent[key] = checkVersion;
      }
    }
  }
}

async function updatePackage(root, selectVersion) {
  const pkgPath = resolve(root, 'package.json');
  const pkg = await readJsonFile(pkgPath);
  message(`\n update package version,package name: ${pkg.name}`);
  pkg.version = selectVersion;
  updateDeps(pkg, ['devDependencies', 'dependencies'], selectVersion);
  await write(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
}

async function updateModulePackage(selectVersion) {
  for (let index = 0; index < m.length; index++) {
    const moduleName = m[index];
    // const moduleSource = findModuleSource(moduleName);
    const moduleSource = getModulePackages(moduleName);
    if (!moduleSource || !moduleSource.source) {
      log(chalk.red(`module not found ${moduleName}`));
      continue;
    }
    const { source } = moduleSource || {};
    for (let index = 0; index < source.length; index++) {
      const packageName = source[index];
      await updatePackage(
        resolve(__dirname, `../${moduleName}/${packageName}`),
        selectVersion
      );
    }
  }
}

async function start() {
  // eslint-disable-next-line no-debugger
  debugger;
  if (!inputVersion) {
    const version = await chooseVersion();
    if (!version) {
      log(`The version number entered is incorrect. inputVersion:${version}`);
      process.exit(1);
    }
    inputVersion = version;
  }
  // inputVersion = '1.0.37';

  moduleInfo = await getModuleTree();
  await updateVersions(inputVersion);
  await updateFile(inputVersion);
  await moduleInstall();
  await buildModules();
  await publishModules(inputVersion);
  log('pushCommit start!!');
  await pushCommit(inputVersion);
  log('release success!!');
}

start();

async function updateVersions(selectVersion) {
  message('\n update global deps version');
  await updatePackage(resolve(__dirname, '..'), selectVersion);
  message('\n update modules deps version');
  await updateModulePackage(selectVersion);
}

async function moduleInstall() {
  message('\n modules install');
  if (skipBuild) {
    log(chalk.yellow(`skip modules install`));
    return true;
  }
  // await exec(`npm run i -- -m`);
  await exec(`pnpm install`);
}

async function buildModules() {
  message('\n build modules');
  if (skipBuild) {
    log(chalk.yellow(`skip build modules`));
    return true;
  }
  for (let index = 0; index < m.length; index++) {
    const moduleName = m[index];
    // const moduleSource = findModuleSource(moduleName);
    const moduleSource = getModulePackages(moduleName);
    if (!moduleSource || !moduleSource.source) {
      log(chalk.red(`module not found ${moduleName}`));
      continue;
    }
    await exec(
      `npm run ${moduleName} -- -m=${moduleName} --${moduleName}=${moduleSource.source.join()}`
    );
    // if (moduleName === 'packages') {
    //   await exec(`npm run build-all `);
    // } else {
    //   await exec(`npm run ${moduleName}`);
    // }
  }
  message(`Compilation completed!`);
}

async function updateFile(selectVersion) {
  message('\n update file start');

  try {
    const diff = await exec('git diff');
    if (diff) {
      await exec('git add -A');
      await exec('git', ['commit', '-m', `release: ${selectVersion}`], {
        skipOptions: { stderr: true }
      });
      // todo...
      // await exec('git', ['tag', `v${selectVersion}`]);
      // await exec('git push');
    }
  } catch (error) {
    log(chalk.red('update file fail: version:' + selectVersion));
    throw new Error(error);
  }
}
async function pushCommit(selectVersion) {
  message('\n update file start');

  try {
    await exec('git push');
  } catch (error) {
    log(chalk.red('push commit fail: version:' + selectVersion));
    throw new Error(error);
  }
}

async function publishPackage(rootPath) {
  const pkgPath = resolve(rootPath, 'package.json');
  if (!existPath(pkgPath)) {
    log(
      chalk.red(
        `publish package err,Package. json not found. path: ${rootPath}`
      )
    );
    return false;
  }
  const pkg = await readJsonFile(pkgPath);
  if (!pkg || pkg.private) {
    return false;
  }
  message(`publish ${pkg.name}`);
  try {
    const result = await exec('npm publish --access public');
    return result;
  } catch (error) {
    log(chalk.red(`publish packag ${pkg.name} fail`), error);
    throw error;
  }
}

async function publishPackages(rootPath, packages, selectVersion) {
  message('\n publishPackages modules start');
  for (let index = 0; index < packages.length; index++) {
    const package = packages[index];
    const packagePath = resolve(rootPath, package);
    await changeDirectory(packagePath);
    await publishPackage(packagePath, selectVersion);
    await changeDirectory(__dirname);
  }
}

async function publishModules(selectVersion) {
  message('\n publish modules start');
  for (let index = 0; index < m.length; index++) {
    const moduleName = m[index];
    // const moduleSource = findModuleSource(moduleName);
    const moduleSource = getModulePackages(moduleName);

    if (!moduleSource || !moduleSource.source) {
      log(chalk.red(`module not found ${moduleName}`));
      continue;
    }
    const { source, path: modulePath } = moduleSource;
    await publishPackages(modulePath, source, selectVersion);
  }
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
