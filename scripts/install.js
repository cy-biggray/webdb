const { dir, middlesDir, cleanDirs, exec, cleanResource } = require('./utils');
const path = require('path');
const minimist = require('minimist');
const args = minimist(process.argv.slice(2));

async function install() {
  await cleanResource(path.resolve(__dirname, '../node_modules'));
  await cleanDirs(dir, 'node_modules');
  if (args.m) {
    await cleanDirs(middlesDir, 'node_modules');
  }
  await exec('pnpm install');
  console.log('init success!!');
}
install();
