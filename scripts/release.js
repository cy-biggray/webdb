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
  changeDirectory,
  findModuleSource
} = require('./utils');
const chalk = require('chalk');
const { getModuleTree } = require('@dswda/service-utils/choose');
const { exec } = require('@dswda/service-utils/fs');
const { message } = require('@dswda/service-utils');
const { STATUS } = require('@dswda/service-utils/constants');
const { execSync } = require('child_process');
const args = minimist(process.argv.slice(2));
let inputVersion = 0;
const skipBuild = args.skipBuild;
let curVersion = require('../package.json').version;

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

let m = args.m;
const independent = args.independent || false;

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

function getPackageDeps(pkg = {}) {
  return Object.keys(pkg.dependencies || {});
}

function getSelectedReleasePackages() {
  const selectedPackages = [];
  for (let index = 0; index < m.length; index++) {
    const moduleName = m[index];
    const moduleSource = getModulePackages(moduleName);
    if (!moduleSource || !moduleSource.source) {
      log(chalk.red(`module not found ${moduleName}`));
      continue;
    }
    const { source, path: modulePath } = moduleSource;
    for (let idx = 0; idx < source.length; idx++) {
      const packageName = source[idx];
      const packagePath = resolve(modulePath, packageName);
      selectedPackages.push({
        moduleName,
        packageName,
        packagePath,
        pkgPath: resolve(packagePath, 'package.json')
      });
    }
  }
  return selectedPackages;
}

async function sortPackagesForPublish() {
  const selectedPackages = getSelectedReleasePackages();
  const selectedMap = new Map();
  const indegreeMap = new Map();
  const nextMap = new Map();

  for (let index = 0; index < selectedPackages.length; index++) {
    const info = selectedPackages[index];
    const pkg = await readJsonFile(info.pkgPath);
    if (!pkg) {
      message(`package.json not found: ${info.pkgPath}`, STATUS.ERROR);
      process.exit(1);
    }
    const releaseInfo = Object.assign({}, info, { pkg });
    selectedMap.set(pkg.name, releaseInfo);
    indegreeMap.set(pkg.name, 0);
    nextMap.set(pkg.name, []);
  }

  for (const [pkgName, info] of selectedMap) {
    const deps = getPackageDeps(info.pkg);
    for (let index = 0; index < deps.length; index++) {
      const depName = deps[index];
      if (!selectedMap.has(depName)) continue;
      nextMap.get(depName).push(pkgName);
      indegreeMap.set(pkgName, indegreeMap.get(pkgName) + 1);
    }
  }

  const ordered = [];
  const pending = [];
  for (const [pkgName, count] of indegreeMap) {
    if (count === 0) {
      pending.push(pkgName);
    }
  }

  while (pending.length) {
    const pkgName = pending.shift();
    ordered.push(selectedMap.get(pkgName));
    const nextList = nextMap.get(pkgName) || [];
    for (let index = 0; index < nextList.length; index++) {
      const nextPkgName = nextList[index];
      const nextCount = indegreeMap.get(nextPkgName) - 1;
      indegreeMap.set(nextPkgName, nextCount);
      if (nextCount === 0) {
        pending.push(nextPkgName);
      }
    }
  }

  if (ordered.length !== selectedMap.size) {
    const remain = [];
    for (const [pkgName, count] of indegreeMap) {
      if (count > 0) remain.push(pkgName);
    }
    message(
      `publish package dependency graph has cycle: ${remain.join(', ')}`,
      STATUS.ERROR
    );
    process.exit(1);
  }

  return ordered;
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

async function getWorktreeStatus() {
  const status = await exec('git status --porcelain=v1');
  if (!status) {
    return [];
  }
  return status
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);
}

async function ensureCleanWorktree() {
  const statusList = await getWorktreeStatus();
  if (!statusList.length) {
    return;
  }
  message(
    `release aborted: working tree is not clean.\n${statusList.join('\n')}`,
    STATUS.ERROR
  );
  process.exit(1);
}

async function updatePackage(root, selectVersion) {
  const pkgPath = resolve(root, 'package.json');
  const pkg = await readJsonFile(pkgPath);
  message(`\n update package version,package name: ${pkg.name}`);
  pkg.version = selectVersion;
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
  moduleInfo = await getModuleTree();
  if (independent) {
    let version = await getIndependentVersion();
    inputVersion = curVersion = version;
  }
  const version = await chooseVersion();
  if (!version) {
    log(`The version number entered is incorrect. inputVersion:${version}`);
    process.exit(1);
  }
  inputVersion = version;

  await ensureCleanWorktree();
  await updateVersions(inputVersion);
  await moduleInstall();
  await buildModules();
  await publishModules(inputVersion);
  log('exe git change code');
  await switchRootPath(updateGitChangeCode, inputVersion);
  log('pushCommit start!!');
  await pushCommit(inputVersion);
  log('release success!!');
}

start();

async function updateVersions(selectVersion) {
  if (!independent) {
    message('\n update global package version');
    await updatePackage(resolve(__dirname, '..'), selectVersion);
  }
  message('\n update modules package version');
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
      `npm run packages -- -m=${moduleName} --${moduleName}=${moduleSource.source.join()}`
    );
  }
  message(`Compilation completed!`);
}

async function updateGitChangeCode(selectVersion) {
  message('\n update file start');

  try {
    const statusList = await getWorktreeStatus();
    if (statusList.length) {
      await exec('git add -u');
      let command = `git commit -m "feat: v${selectVersion}"`;
      if (independent) {
        const independentPackageName = args[m[0]];
        command = `git commit -m "release: v${selectVersion} independent package name: ${independentPackageName}"`;
      }
      execSync(command);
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
  await exec('pnpm pack --dry-run');
  message(`publish ${pkg.name}`);
  try {
    const result = await exec('pnpm publish --access public --no-git-checks');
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
    const curPath = process.cwd();
    await changeDirectory(packagePath);
    await publishPackage(packagePath, selectVersion);
    await changeDirectory(curPath);
  }
}

async function publishModules(selectVersion) {
  message('\n publish modules start');
  const orderedPackages = await sortPackagesForPublish();
  const curPath = process.cwd();
  for (let index = 0; index < orderedPackages.length; index++) {
    const info = orderedPackages[index];
    await changeDirectory(info.packagePath);
    await publishPackage(info.packagePath, selectVersion);
    await changeDirectory(curPath);
  }
}
function checkIndependentCount() {
  if (!m || !Array.isArray(m) || !m.length) {
    message('Please select module', STATUS.ERROR);
    process.exit(1);
  }
  if (m.length > 1) {
    message(
      'Individual complete packages can only be one at a time',
      STATUS.ERROR
    );
    process.exit(1);
  }
}

async function getIndependentVersion() {
  // 1. 独立包版本号需要手动输入 2. 独立完整包每次只能一个。
  checkIndependentCount();
  const moduleName = m[0];
  // inputVersion = 0;
  const module = moduleInfo.tree[moduleName];
  if (!module) {
    message(`Module not found ${moduleName}`, STATUS.ERROR);
    process.exit(1);
  }
  if (!module.length) {
    message(`There is no package in module  ${moduleName}`, STATUS.ERROR);
    process.exit(1);
  }
  let pkg = null;
  const packageName = args[moduleName];
  for (let index = 0; index < module.length; index++) {
    const info = module[index];
    if (info.name === packageName) {
      pkg = info;
      break;
    }
  }
  if (!pkg) {
    message(
      `package ${packageName} was not found under module ${moduleName}`,
      STATUS.ERROR
    );
    process.exit(1);
  }
  const packageInfo = pkg.packageInfo;
  if (!packageInfo) {
    message(
      `package ${packageName} does not have a package.json file`,
      STATUS.ERROR
    );
    process.exit(1);
  }
  return packageInfo.version;
}
async function switchRootPath() {
  const curRoot = __dirname;
  const rootPath = process.cwd();
  const param = Array.from(arguments);
  const exec = param.shift();
  changeDirectory(rootPath);
  try {
    await exec(...param);
  } catch (error) {
    message(
      'An error message is displayed when switchRootPathSync is executed, fn: ' +
        exec.name,
      STATUS.ERROR
    );
    process.exit(1);
  }
  changeDirectory(curRoot);
}
