const { build } = require('esbuild');
const nodePolyfills = require('@esbuild-plugins/node-modules-polyfill');
const path = require('path');
const { cleanResource } = require('./utils');
const outfile = path.resolve(process.cwd(), `./dist/pffe.js`);

const {
  webWorkerPlugin
} = require('../../../scripts/plugins/esbuild-plugin-webworker');

const entry = [path.resolve(__dirname, `../src/index.ts`)];

function start() {
  cleanResource(path.resolve(process.cwd(), `./dist`));
  console.log('lxh---entry::', entry);
  build({
    entryPoints: entry,
    outfile,
    bundle: true,
    external: [],
    sourcemap: true,
    platform: 'node',
    format: 'cjs',
    plugins: [webWorkerPlugin()],
    watch: {
      onRebuild(error) {
        if (!error) console.log(`rebuilt:`, error);
      }
    }
  });
}

start();
