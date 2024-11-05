const { dir, middlesDir, cleanDirs, cleanResource } = require('./utils');
const { exec } = require('@dswda/service-utils/fs');
const path = require('path');
const minimist = require('minimist');
const args = minimist(process.argv.slice(2));

async function install() {
  await cleanResource(path.resolve(__dirname, '../node_modules'));
  await cleanDirs(dir, 'node_modules');
  if (args.m) {
    await cleanDirs(middlesDir, 'node_modules');
  }
  try {
    await exec('pnpm install');
  } catch (error) {
    throw new Error('install fail', error);
  }
  console.log('init success!!');
}
install();
