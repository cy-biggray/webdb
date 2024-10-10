#!/usr/bin/env node

process.exitCode = 0;

const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const path = require('path');
const fs = require('fs');

const { getAbsolutePath, message } = require('../scripts/utils.js');

const {
  DEFAULT_CONFIG_FILE,
  STATUS,
  HELP_TEXT
} = require('../scripts/constants.js');

const { input, help } = normalizeOptions(args);

if (help) {
  message(HELP_TEXT);
  process.exit(0);
}

let config = '';

try {
  config = require(input);
} catch (error) {
  message(`configuration file not found,path:${input}`, STATUS.ERROR);
  process.exit(1);
}

if (!config) {
  message(`configuration file not found,path:${input}`, STATUS.ERROR);
  process.exit(1);
}

const pffe = require('../index.js');
if (!pffe) {
  message(`pffe parsing engine not found`, STATUS.ERROR);
  process.exit(1);
}

pffe(config);

function normalizeOptions(args) {
  const { c, h } = args || {};
  const options = {};
  let configPath = getAbsolutePath(
    path.resolve(process.cwd(), DEFAULT_CONFIG_FILE)
  );

  if (c) {
    configPath = getAbsolutePath(c);
  }
  options.input = configPath;
  if (h) {
    options.help = true;
  }
  return options;
}
