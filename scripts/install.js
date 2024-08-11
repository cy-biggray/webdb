const { dir, cleanDirs, exec, cleanResource } = require('./utils');
const path = require('path');

async function install() {
  await cleanResource(path.resolve(__dirname, '../node_modules'));
  await cleanDirs(dir, 'node_modules');
  await exec('pnpm install');
  console.log('init success!!');
}
install();
