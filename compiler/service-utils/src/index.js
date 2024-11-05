const chalk = require('chalk');
const fs = require('fs');
const { STATUS } = require('./constants');
const { normalizePath } = require('@rollup/pluginutils');
const path = require('path');
const yaml = require('js-yaml');
const resolve = path.resolve;

const log = console.log;

chalk.level = 1;

async function setFileAuthority(path, mode = '777') {
  try {
    await fs.promises.chmod(path, mode);
  } catch (error) {
    throw new Error(`Failed to set file/folder permissions: path:${path}`);
  }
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

function readJsonFileSync(inputFilePath, encode = 'utf-8') {
  try {
    if (!inputFilePath) return undefined;
    const file = readFileSync(inputFilePath, encode);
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
async function copyFile(inputFile, outputFile) {
  try {
    await fs.promises.copyFile(inputFile, outputFile);
    log('copy file success!!');
  } catch (error) {
    throw new Error(`Copy file failed,err:${error}`);
  }
}
function changeDirectory(path) {
  process.chdir(path);
}
const color = function (type) {
  switch (type) {
    case STATUS.SUCCESS:
      return chalk.green;

    case STATUS.ERROR:
      return chalk.red;

    case STATUS.WARNING:
      return chalk.yellow;
    default:
      return chalk.green;
  }
};
function message(msg, type = STATUS.SUCCESS) {
  log(color(type)(msg));
}

function talk(msg, type = STATUS.SUCCESS) {
  return color(type)(msg);
}

// mode: write | append
function writeSync(path, code, options = {}) {
  const { mode = 'write' } = options;
  try {
    if (mode === 'append') {
      return fs.appendFileSync(path, code, 'utf-8');
    }
    return fs.writeFileSync(path, code, 'utf-8');
  } catch (error) {
    throw new Error(`${mode} file fail. error:${error}`);
  }
}

// mode: write | append
async function write(path, code, options = {}) {
  const { mode = 'write' } = options;
  if (mode === 'append') {
    return new Promise(resolve => {
      fs.appendFile(path, code, 'utf-8', (err, data) => {
        if (err) {
          throw new Error('compiler confiig file fail from write', err);
        }
        resolve(data);
      });
    });
  }

  return new Promise(resolve => {
    fs.writeFile(path, code, 'utf-8', (err, data) => {
      if (err) {
        throw new Error('compiler confiig file fail from write', err);
      }
      resolve(data);
    });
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
function readFileSync(inputFilePath, encode = 'utf-8') {
  if (!existPath(inputFilePath)) {
    return undefined;
  }
  try {
    return fs.readFileSync(inputFilePath, encode);
  } catch (error) {
    throw new Error('File reading failure, error:' + error);
  }
}
async function copyFileSync(inputFile, outputFile) {
  try {
    fs.copyFileSync(inputFile, outputFile);
    log('copy file success!!');
  } catch (error) {
    throw new Error(`Copy file failed,err:${error}`);
  }
}
function renameFileSync(oldPath, newPath) {
  try {
    return fs.renameSync(oldPath, newPath);
  } catch (error) {
    throw new Error(
      `Failed to modify the file name. Procedure, error:${error}`
    );
  }
}

function isDir(dirPath = '') {
  if (!dirPath || !existPath(dirPath)) return false;
  const stat = fs.statSync(dirPath);
  return stat.isDirectory();
}

function isFile(filePath = '') {
  if (!filePath || !existPath(filePath)) return false;
  const stat = fs.statSync(filePath);
  return stat.isFile();
}

function cleanResourceSync(filePath, recursive = true) {
  if (!fs.existsSync(filePath)) return true;
  const stat = fs.statSync(filePath);
  if (stat.isFile()) {
    fs.unlinkSync(filePath);
    return true;
  } else if (stat.isDirectory()) {
    try {
      return fs.rmSync(filePath, { recursive });
    } catch (error) {
      throw new Error('Failed tp clear the file/folder,error:' + error);
    }
  } else {
    return true;
  }
}
function getAbsolutePath(filePath) {
  if (path.isAbsolute(filePath)) return normalizePath(filePath);
  return normalizePath(path.resolve(process.cwd(), filePath));
}

function readdir(dirPath = '') {
  if (!existPath(dirPath)) return undefined;
  return fs.readdirSync(dirPath);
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

module.exports = {
  readJsonFileSync,
  loadYamlFile,
  resolve,
  isFile,
  isDir,
  readdir,
  getAbsolutePath,
  log,
  cleanResourceSync,
  renameFileSync,
  copyFileSync,
  readFileSync,
  writeSync,
  message,
  talk,
  changeDirectory,
  copyFile,
  cleanDirs,
  write,
  codeIndent,
  base64ToBlob,
  requireFetch,
  readJsonFile,
  readFile,
  cleanResource,
  existPath,
  setFileAuthority
};
