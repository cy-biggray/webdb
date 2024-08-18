const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const { exec: execCommand } = require('node:child_process');
const { BUILD_SOURCE, SOURCE_CONFIG_NAME } = require('./constants');

const resolve = path.resolve;

const dir = resolve(__dirname, '../packages');

const middlesDir = resolve(__dirname, '../middles');

const dirMap = {
  middles: middlesDir,
  packages: dir
};

function getRootDir(pkg) {
  return dirMap[pkg] || dir;
}

function exec(command = '') {
  return new Promise((resolve, reject) => {
    execCommand(command, (err, stdout, stderr) => {
      if (err) {
        console.err(`exec error: ${err}`);
        reject(err);
        return false;
      }
      if (stderr) {
        console.err(`stderr: ${stderr}`);
        reject(stderr);
        return false;
      }
      return resolve();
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
    const file = await readFile(inputFilePath, encode);
    const json = JSON.parse(file);
    return json;
  } catch (error) {
    return {};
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
        return reject(new Error('generator template file fail'));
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

module.exports = {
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
