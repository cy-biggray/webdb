const path = require('path');
const { build } = require('esbuild');
const minimist = require('minimist');
const nodePolyfills = require('@esbuild-plugins/node-modules-polyfill');
const args = minimist(process.argv.slice(2));
const target = args._.length ? args._[0] : 'webdb';
const format = args.f || 'global';
// const sourceMap = args.s || false;
const { webWorkerPlugin } = require('./plugins/esbuild-plugin-webworker');
const { effectivePackage, cleanResource } = require('./utils');
const { workerEnterFile } = require('./compiler');

if (!effectivePackage(target)) {
  throw new Error('The target is invalid!');
}

async function start() {
  if (target === 'collection') {
    buildCode(target, format);
    return;
  }

  await buildCode('collection', 'global').then(async resource => {
    const { pkg } = resource;
    const filePath = path.resolve(__dirname, `../packages/collection/dist`);
    await workerEnterFile(
      undefined,
      path.resolve(filePath, `collection.worker.js`),
      pkg.buildOptions.name
    );
    await buildCode(target, format, { worker: true });
    console.log('start success!!!');
  });
}

async function buildCode(target, format, option = { worker: false }) {
  const outputFormat = format.startsWith('global')
    ? 'iife'
    : format === 'cjs'
      ? 'cjs'
      : 'esm';
  const pkgRoot = path.resolve(__dirname, `../packages/${target}`);
  const pkg = require(path.resolve(pkgRoot, `./package.json`));
  let external = [];
  await cleanResource(path.resolve(pkgRoot, './dist'));

  const outfile = path.resolve(pkgRoot, `./dist/${target}.${format}.js`);

  const relativeOutfile = path.relative(process.cwd(), outfile);
  if (format === 'cjs' || format.includes('esm-bundler')) {
    external = [
      ...external,
      ...Object.keys(pkg.dependencies || {}),
      ...Object.keys(pkg.peerDependencies || {}),
      'path',
      'url',
      'stream'
    ];
  }
  return build({
    entryPoints: [path.resolve(pkgRoot, `./src/index.ts`)],
    outfile,
    bundle: true,
    external,
    sourcemap: true,
    format: outputFormat,
    globalName: pkg.buildOptions?.name,
    platform: format === 'cjs' ? 'node' : 'browser',
    plugins: [
      webWorkerPlugin(option),
      format === 'cjs' || pkg.buildOptions?.enableNonBrowserBranches
        ? [nodePolyfills.default()]
        : undefined
    ].filter(Boolean),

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
    return { outfile, pkg };
  });
}
start();
