const minimist = require('minimist');
const path = require('path');
const args = minimist(process.argv.slice(2));
const { actionConfig } = require('../constants/config');
const { execSync } = require('node:child_process');

const { existsSync } = require('fs');

let functions = Object.keys(actionConfig);

const commentMarkReg = /\/\*+\s*functions\s*\*+\/[\d\D]*/gim;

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
    if (actionConfig[name]) {
      fs.push(name);
    }
  }
  if (fs.length) {
    functions = fs;
  }
}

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

// writeSync(enter, enterCode);

generateTemplateFile(enterTempPath, { functions: code }, enterTmpOutputPath);
const functionsCode = readFileSync(enterTmpOutputPath);
writeSync(enter, enterCode + '\n' + functionsCode);
cleanResourceSync(enterTmpOutputPath);
compiler();
cleanResourceSync(enter);
renameFileSync(copyEnterFile, enter);
compiler('npm run compiler-parser');

function compiler(command = 'npm run compiler-engine') {
  execSync(command);
}
