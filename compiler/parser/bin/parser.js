#!/usr/bin/env node

process.exitCode = 0;

if (require.main !== module) return false;

const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const { execSync } = require('child_process');
const { HELP_TEXT } = require('../scripts/constants');
const {
  message,
  getAbsolutePath,
  cleanResourceSync
} = require('@dswda/pffe/compiler-utils');
const { cli } = require('./parser-cli');
const path = require('path');

/**
 * r: reset        重置还原
 * h: help         帮助文本
 * f: functions    选择解析的功能
 */
const { r, h, f } = args;
if (h) {
  message(HELP_TEXT);
  process.exit(0);
}
const preRoot = process.cwd();
const curRoot = path.resolve(__dirname, '..');
process.chdir(curRoot);

// pffe.config.js -> outputFile

const outputPath = getAbsolutePath(path.resolve(process.cwd(), 'build'));
cleanResourceSync(outputPath);
if (r) {
  execSync('npm run compiler-engine');
  process.exit(0);
}

if (f) {
  cli().finally(processResult);
  process.exit(0);
}

cli().finally(processResult);

function processResult() {
  process.chdir(preRoot);
  message('\n update success!');
}
