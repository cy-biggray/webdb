const fs = require('fs');
const { existsSync } = require('fs');
const { normalizePath } = require('@rollup/pluginutils');
const path = require('path');
const chalk = require('chalk');
const { STATUS } = require('./constants');

chalk.level = 1;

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

const message = (msg, type = STATUS.SUCCESS) => {
  console.log(color(type)(msg));
};

function getAbsolutePath(filePath) {
  if (path.isAbsolute(filePath)) return normalizePath(filePath);
  return normalizePath(path.resolve(process.cwd(), filePath));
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
    if (!existsSync(inputFilePath)) {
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
  if (!existsSync(inputFilePath)) {
    return undefined;
  }
  try {
    return fs.readFileSync(inputFilePath, encode);
  } catch (error) {
    throw new Error('File reading failure, error:' + error);
  }
}

async function copyFile(inputFile, outputFile) {
  try {
    await fs.promises.copyFile(inputFile, outputFile);
    console.log('copy file success!!');
  } catch (error) {
    throw new Error(`Copy file failed,err:${error}`);
  }
}

async function copyFileSync(inputFile, outputFile) {
  try {
    fs.copyFileSync(inputFile, outputFile);
    console.log('copy file success!!');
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

module.exports = {
  cleanResourceSync,
  renameFileSync,
  copyFileSync,
  copyFile,
  writeSync,
  readFileSync,
  readFile,
  write,
  cleanResource,
  getAbsolutePath,
  message,
  STATUS
};
