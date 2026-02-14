const minimist = require('minimist');
const path = require('path');
const args = minimist(process.argv.slice(2));
const { actionConfig } = require('../constants/config');
const { execSync } = require('node:child_process');

const { existsSync } = require('fs');

let functions = Object.keys(actionConfig);

const commentMarkReg = /\/\*+\s*functions\s*\*+\/[\d\D]*/gim;
const normalizeActionName = name =>
  String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
const actionNameMap = new Map(
  Object.keys(actionConfig).map(name => [normalizeActionName(name), name])
);

const config = require('../pffe.config');

const {
  message,
  STATUS,
  getAbsolutePath,
  readFileSync,
  writeSync,
  copyFileSync,
  renameFileSync,
  cleanResourceSync
} = require('@dswda/pffe/compiler-utils');

const { generateTemplateFile } = require('./utils');

const enterTempPath = path.resolve(process.cwd(), 'functions.ejs');
// debugger;
const enterTmpOutputPath = path.resolve(
  process.cwd(),
  './enterTemplateFile.js'
);
const f = args.f; // functions

if (f) {
  const inputFunctions = f.split(',');
  const fs = [];
  for (let index = 0; index < inputFunctions.length; index++) {
    const name = inputFunctions[index];
    const matchName = actionNameMap.get(normalizeActionName(name));
    if (matchName && actionConfig[matchName]) {
      fs.push(matchName);
    }
  }
  if (fs.length) {
    functions = fs;
  } else {
    message(
      `No matched parser actions found for: ${f}. Available actions: ${Object.keys(
        actionConfig
      ).join(', ')}`,
      STATUS.ERROR
    );
    process.exit(1);
  }
}

(async () => {
  cleanResourceSync(path.resolve(process.cwd(), 'build'));
  if (!f) {
    compiler();
    compiler('npm run compiler-parser');
    return true;
  }

  let code = [];
  for (let index = 0; index < functions.length; index++) {
    const name = functions[index];
    const { start } = actionConfig[name];
    if (!start || !start.length) continue;
    code.push(start.reduce((pre, cur) => `${pre} / ${cur}`));
  }

  code = code.join(' / ');
  const enter = getAbsolutePath(config.inputFile);
  const copyEnterFile = enter + '-copy';
  if (!enter || !existsSync(enter)) {
    message('No entry file path found', STATUS.ERROR);
    process.exit(1);
  }

  copyFileSync(enter, copyEnterFile);
  const enterFile = readFileSync(enter);
  const enterCode = enterFile.replace(commentMarkReg, '');

  try {
    await generateTemplateFile(
      enterTempPath,
      { functions: code },
      enterTmpOutputPath
    );
    const functionsCode = readFileSync(enterTmpOutputPath);
    if (!functionsCode) {
      throw new Error('generate template file fail');
    }
    writeSync(enter, enterCode + '\n' + functionsCode);
    compiler();
    compiler('npm run compiler-parser');
  } finally {
    cleanResourceSync(enterTmpOutputPath);
    if (existsSync(copyEnterFile)) {
      cleanResourceSync(enter);
      renameFileSync(copyEnterFile, enter);
    }
  }
})().catch(error => {
  message('compiler file fail error: ' + error, STATUS.ERROR);
  process.exit(1);
});

function compiler(command = 'npm run compiler-engine') {
  execSync(command, {
    stdio: 'inherit',
    maxBuffer: 1024 * 1024 * 20
  });
}
