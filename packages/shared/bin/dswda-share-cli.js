#!/usr/bin/env node

process.exitCode = 0;

if (require.main !== module) return false;
const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const { message, existPath } = require('@dswda/service-utils');
const { removeWorkerCode } = require('@dswda/service-utils/worker');
const { HELP_TEXT } = require('../scripts/constants');
const path = require('path');
const fs = require('fs');
const { STATUS } = require('@dswda/service-utils/constants');

const dtsReg = /\w+\.d\.ts$/;
const mapReg = /[\w\W]+\.map$/;
/**
 * -r: remove      移除worker
 * --remove        移除worker
 * h: help         帮助文本
 */
const { r, h, remove } = args;
if (h) {
  message(HELP_TEXT);
  process.exit(0);
}

if (r || remove) {
  removeBuiltInWorker();
  process.exit(0);
}

function removeBuiltInWorker() {
  const sourceDir = path.resolve(__dirname, '../dist');
  if (!existPath(sourceDir)) {
    message('Resource not found', STATUS.ERROR);
    process.exit(0);
  }
  const fileList = fs.readdirSync(sourceDir);
  for (let index = 0; index < fileList.length; index++) {
    const fileName = fileList[index];
    if (dtsReg.test(fileName) || mapReg.test(fileName)) {
      continue;
    }
    const filePath = path.resolve(__dirname, `../dist/${fileName}`);
    removeWorkerCode(filePath);
  }
}
