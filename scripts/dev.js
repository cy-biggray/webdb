const path = require('path');
const { build } = require('esbuild');
const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const target = args._.length ? args._[0] : 'webdb';
const format = args.f || 'global';
// const { webWorkerPlugin } = require('./esbuild-plugin-webworker');
// const sourceMap = args.s || false;
const nodePolyfills = require('@esbuild-plugins/node-modules-polyfill');
const outputFormat = format.startsWith('global')
  ? 'iife'
  : format === 'cjs'
  ? 'cjs'
  : 'esm';
const pkg = require(path.resolve(
  __dirname,
  `../packages/${target}/package.json`
));
let external = [];

const outfile = path.resolve(
  __dirname,
  `../packages/${target}/dist/${target}.${format}.js`
);
const relativeOutfile = path.relative(process.cwd(), outfile);
if (format === 'cjs' || format.includes('esm-bundler')) {
  // eslint-disable-next-line no-global-assign
  external = [
    ...external,
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.peerDependencies || {}),
    'path',
    'url',
    'stream'
  ];
}
// console.log('lxh---11111', webWorkerPlugin);
build({
  entryPoints: [path.resolve(__dirname, `../packages/${target}/src/index.ts`)],
  outfile,
  bundle: true,
  external,
  sourcemap: true,
  format: outputFormat,
  globalName: pkg.buildOptions?.name,
  platform: format === 'cjs' ? 'node' : 'browser',
  plugins:
    //    webWorkerPlugin
    format === 'cjs' || pkg.buildOptions?.enableNonBrowserBranches
      ? [nodePolyfills.default()]
      : undefined,
  define: {
    __COMMIT__: `"dev"`,
    __VERSION__: `"${pkg.version}"`,
    __DEV__: `true`,
    __GLOBAL__: String(format === 'global')
  },
  watch: {
    onRebuild(error) {
      if (!error) console.log(`rebuilt: ${relativeOutfile}`);
    }
  }
}).then(() => {
  console.log(`watching: ${relativeOutfile}`);
});
