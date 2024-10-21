const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const chalk = require('chalk');
const { exec: execCommand, spawn } = require('node:child_process');
const { BUILD_SOURCE, SOURCE_CONFIG_NAME } = require('./constants');
const yaml = require('js-yaml');
const resolve = path.resolve;
const log = console.log;

const dir = resolve(__dirname, '../packages');
const middlesDir = resolve(__dirname, '../middles');
const compilerPluginDir = resolve(__dirname, '../compiler-plugin');
chalk.level = 1;
let dirMap = {
  middles: middlesDir,
  packages: dir,
  'compiler-plugin': compilerPluginDir
};

function initModuleConfig() {
  const { packages } = loadYamlFile(
    resolve(process.cwd(), 'pnpm-workspace.yaml')
  );
  dirMap = packages.reduce((pre, cur) => {
    const moduleName = cur.split('/').shift();
    return Object.assign(pre, {
      [moduleName]: resolve(process.cwd(), moduleName)
    });
  }, {});
  return packages;
}

function getRootDir(pkg) {
  return dirMap[pkg] || dir;
}

function skipStdErr(stderr, skip = false) {
  if (skip) {
    return true;
  }
  if (Buffer.isBuffer(stderr)) {
    stderr = stderr.toString();
  }
  if (
    stderr.includes('Debugger listening on ws://') ||
    stderr.includes('warning:') ||
    stderr.includes('npm notice') ||
    stderr.includes('remote: Powered')
  ) {
    log(chalk.yellow(`stderr: ${stderr}`));
    return true;
  }
  // todo... Temporary solution)
  if (stderr.includes('Circular dependency')) {
    log(chalk.yellow(`stderr: ${stderr}`));
    return true;
  }
  // npm run link warning
  if (stderr.includes('npm run lint')) {
    log(chalk.yellow(`stderr: ${stderr}`));
    return true;
  }

  if (stderr.includes('Everything up-to-date')) {
    log(chalk.yellow(`stderr: ${stderr}`));
    return true;
  }
  // lint-staged  skip
  if (/lint-staged/.test(stderr)) {
    log(chalk.yellow(`stderr: ${stderr}`));
    return true;
  }

  return false;
}

function exec(command = '') {
  return new Promise((resolve, reject) => {
    const param = Array.from(arguments) || [];
    const lastArg = param.pop();
    let skipOptions = {};
    if (Object.prototype.toString.call(lastArg) === '[object Object]') {
      if (lastArg.skipOptions) {
        skipOptions = lastArg.skipOptions;
        delete lastArg.skipOptions;
        if (Object.keys(lastArg).length) {
          param.push(lastArg);
        }
      }
    } else {
      lastArg && param.push(lastArg);
    }
    if (param.length <= 1) {
      execCommand(command, (err, stdout, stderr) => {
        if (err) {
          console.log(`exec error: ${err}`);
          reject(err);
          return false;
        }
        if (stderr) {
          // 跳过调试模式报错&警告
          return skipStdErr(stderr, skipOptions.stderr)
            ? resolve(stdout)
            : reject(stderr);
        }
        return resolve(stdout);
      });
      return true;
    }
    const args = param.slice(1);

    const child = spawn(command, ...args);
    child.stdout.setEncoding('utf-8');
    const { stdout, stderr } = child || {};
    stdout.on('data', data => {
      resolve(data);
    });
    stderr.on('data', data => {
      skipStdErr(data, skipOptions.stderr) ? resolve(data) : reject(data);
      // reject(data);
    });
    child.on('close', code => {
      log(chalk.yellow(`CCommand interrupt exit: code:${code}`));
      reject(new Error(`Abnormal exit, code:${code}`));
    });
  });
}
async function setFileAuthority(path, mode = '777') {
  try {
    await fs.promises.chmod(path, mode);
  } catch (error) {
    throw new Error(`Failed to set file/folder permissions: path:${path}`);
  }
}

const getDefaultTargets = rootDir => {
  if (!rootDir) {
    rootDir = dir;
  }
  return fs.readdirSync(rootDir).filter(f => {
    const dirPath = `${rootDir}/${f}`;
    const pckPath = `${dirPath}/package.json`;

    if (!fs.existsSync(dirPath) || !fs.existsSync(pckPath)) return false;
    if (!fs.statSync(dirPath).isDirectory()) return false;
    const source = require(pckPath);
    return !source.private && source.buildOptions;
  });
};

function effectivePackage(name = '', path) {
  if (!name) return false;
  return getDefaultTargets(path).indexOf(name) > -1;
}
function formatTarget(targets, path) {
  if (!targets.length) return getDefaultTargets(path);
  const map = {};
  for (let index = 0; index < targets.length; index++) {
    const target = targets[index];
    map[target] = true;
  }
  const list = getDefaultTargets(path).filter(target => map[target]);
  if (list.length) {
    return list;
  }
  return getDefaultTargets(path);
}

function existPath(filePath) {
  return fs.existsSync(filePath);
}

async function cleanResource(filePath, recursive = true) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(filePath)) return resolve();
    const stat = fs.statSync(filePath);
    if (stat.isFile()) {
      fs.unlinkSync(filePath);
      return resolve();
    } else if (stat.isDirectory()) {
      fs.rm(filePath, { recursive }, err => {
        if (err) {
          return reject(err);
        }
        return resolve();
      });
      // return resolve();
    } else {
      return resolve();
    }
  });
}

async function readFile(inputFilePath, encode = 'utf-8') {
  return new Promise((resolve, reject) => {
    if (!existPath(inputFilePath)) {
      return resolve(undefined);
    }
    fs.readFile(inputFilePath, encode, function (err, data) {
      if (err) {
        reject(err);
      }
      resolve(data);
    });
  });
}

async function readJsonFile(inputFilePath, encode = 'utf-8') {
  try {
    if (!inputFilePath) return undefined;
    const file = await readFile(inputFilePath, encode);
    const json = JSON.parse(file);
    return json;
  } catch (error) {
    return undefined;
  }
}

function requireFetch(path) {
  delete require.cache[require.resolve(path)];
  return require(path);
}

function base64ToBlob(base64, contentType = '') {
  const byteChar = atob(base64.splt(';base64,')[1]);
  const byteArrays = new Uint8Array(byteChar.length);
  for (let index = 0; index < byteChar.length; index++) {
    byteArrays[index] = byteChar.charCodeAt(index);
  }
  return new Blob([byteArrays], { type: contentType });
}

async function codeIndent(filePath = '') {
  if (!filePath) return false;
  if (!fs.existsSync(filePath)) return false;
  try {
    let code = await readFile(filePath);
    code = code.replace(/\r|\n/g, '').replace(/\s+/g, ' ');
    await write(filePath, code);
  } catch (error) {
    throw new Error('Failed to compile worker file. Procedure!');
  }
}

async function write(path, code) {
  return new Promise(resolve => {
    fs.writeFile(path, code, 'utf-8', (err, data) => {
      if (err) {
        throw new Error('compiler confiig file fail from write', err);
      }
      resolve(data);
    });
  });
}

async function cleanDirs(dir, directoryName) {
  const pkgNameList = fs.readdirSync(dir);
  for (let index = 0; index < pkgNameList.length; index++) {
    const f = pkgNameList[index];
    let distPath = `${dir}/${f}`;
    if (directoryName) {
      distPath += `/${directoryName}`;
    }
    await cleanResource(distPath);
  }
}

async function generateTemplateFile(filePath = '', options = {}, outPath = '') {
  return new Promise((resolve, reject) => {
    if (!filePath || !outPath) return reject(new Error('The params invalid'));
    ejs.renderFile(filePath, options, function (err, code) {
      if (err) {
        return reject(
          new Error(
            `generator template file fail,filePath:${filePath},outPath:${outPath},error:${err}`
          )
        );
      }
      fs.writeFileSync(outPath, code);
      resolve(outPath);
    });
  });
}

async function copyFile(inputFile, outputFile) {
  try {
    await fs.promises.copyFile(inputFile, outputFile);
    console.log('copy file success!!');
  } catch (error) {
    throw new Error(`Copy file failed,err:${error}`);
  }
}

async function loadModuleConfig(moduleName) {
  if (!moduleName) return {};
  const filePath = resolve(
    process.cwd(),
    moduleName,
    BUILD_SOURCE,
    SOURCE_CONFIG_NAME
  );
  if (!existPath(filePath)) return {};
  const json = readJsonFile(filePath);
  return json;
}

async function changeDirectory(path) {
  await process.chdir(path);
}
function loadYamlFile(filePath) {
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = yaml.load(fileContents);
    return data;
  } catch (err) {
    console.error('reading yaml file fail:', err);
  }
}

function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function findModuleSource(moduleName) {
  const modulePath = resolve(__dirname, `../${moduleName}`);
  if (!existPath(modulePath)) return false;
  const moduleSource = getDefaultTargets(modulePath);
  if (!Array.isArray(moduleSource)) return false;
  return { source: moduleSource, path: modulePath };
}

module.exports = {
  findModuleSource,
  hasOwn,
  loadYamlFile,
  initModuleConfig,
  changeDirectory,
  log,
  setFileAuthority,
  copyFile,
  resolve,
  loadModuleConfig,
  generateTemplateFile,
  readJsonFile,
  exec,
  cleanDirs,
  dir,
  middlesDir,
  write,
  codeIndent,
  base64ToBlob,
  requireFetch,
  readFile,
  getDefaultTargets,
  formatTarget,
  cleanResource,
  effectivePackage,
  getRootDir,
  existPath
};
