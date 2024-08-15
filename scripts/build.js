const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const {
  getDefaultTargets,
  formatTarget,
  cleanResource,
  requireFetch,
  codeIndent,
  getRootDir,
  existPath
} = require('./utils');
const { env } = require('./buildEnv');
const { rollup } = require('rollup');
const fs = require('fs');
const path = require('path');
const { compileFile, workerEnterFile } = require('./compiler');
const { Extractor, ExtractorConfig } = require('@microsoft/api-extractor');
const { DEFAULT_BUILD_PACKAGE } = require('./constants');

const targets = args._;
const b = args.b || DEFAULT_BUILD_PACKAGE;
const rootDir = getRootDir(b);
const defaultTargets = getDefaultTargets(rootDir);
const sourceMap = (s => {
  const map = {};
  defaultTargets.map(target => (map[target] = false));
  if (!s) return map;
  const list = s.split('|');
  if (!list.length) return map;
  for (let index = 0; index < list.length; index++) {
    const sourceMap = list[index];
    if (Object.prototype.hasOwnProperty.call(map, sourceMap)) {
      map[sourceMap] = true;
    }
  }
  return map;
})(args.s);
const rollupConfigPath = path.resolve(__dirname, '../rollup.config.js');
const rollupConfigCompilePath = path.resolve(
  __dirname,
  '../rollup.config.compile.js'
);

async function apiExtractorGenerate(name) {
  debugger;
  const rootPath = path.resolve(__dirname, `../${b}/${name}`);
  const inputFilePath = rootPath + '/api-extractor.json';
  const typesPath = path.resolve(rootPath, './dist/types');
  if (!existPath(typesPath)) return;
  const extractorConfig = ExtractorConfig.loadFileAndPrepare(inputFilePath);
  const extractorResult = Extractor.invoke(extractorConfig, {
    localBuild: true,
    showVerboseMessages: true
  });
  const isExist = await new Promise(resolve => {
    let intervalTimes = 5;
    let exitFlag = false;
    const timer = setInterval(async () => {
      exitFlag = await fs.existsSync(typesPath);
      intervalTimes--;
      if (exitFlag || intervalTimes === 0) {
        clearInterval(timer);
        resolve(exitFlag);
      }
    }, 100);
  });

  if (!isExist) {
    console.error('API Extractor not find index.d.ts');
    return;
  }

  if (extractorResult.succeeded) {
    cleanResource(typesPath);
  } else {
    console.error(
      `API Extractor completed with ${extractorResult.errorCount} errors` +
        ` and ${extractorResult.warningCount} warnings`
    );
  }
}

async function start() {
  await cleanResource(rollupConfigCompilePath);
  await compileFile(rollupConfigPath, rollupConfigCompilePath);
  await buildAll(
    targets.length ? formatTarget(targets, rootDir) : defaultTargets
  );
  await cleanResource(rollupConfigCompilePath);
  console.log('build success!!!');
}

start();

async function buildAll(targets = []) {
  // eslint-disable-next-line no-debugger
  debugger;
  for (let index = 0; index < targets.length; index++) {
    const target = targets[index];
    await build(target, sourceMap[target]);
  }
}

async function buildWorker(target) {
  const pkgRoot = path.resolve(__dirname, `../${b}/${target}`);
  const pkg = require(path.resolve(pkgRoot, `./package.json`));
  const compilerWorker = pkg.buildOptions.worker;
  if (!compilerWorker) return;
  const fileOut = path.resolve(pkgRoot, `./dist/${target}.worker.js`);
  // const fileRequire = path.resolve(pkgRoot, `./dist/${target}.cjs.js`);
  const workerPath = await workerEnterFile(
    `./${target}.cjs.js`,
    fileOut,
    pkg.buildOptions.name
  );
  await codeIndent(workerPath);
}

async function build(target, sourceMap) {
  await env({ target, formats: '', sourceMap, b });
  const configs = requireFetch(rollupConfigCompilePath).default;
  if (!Array.isArray(configs || !configs.length)) {
    throw new Error('unknow config file!!!');
  }
  await cleanResource(path.resolve(__dirname, `../${b}/${target}/dist`));
  for (let index = 0; index < configs.length; index++) {
    const config = configs[index];
    const bundle = await rollup(config);
    await bundle.write(config.output);
  }
  await buildWorker(target);
  await apiExtractorGenerate(target);
}
