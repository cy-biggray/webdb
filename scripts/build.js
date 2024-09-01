const minimist = require('minimist');
const args = minimist(process.argv.slice(2));
const {
  getDefaultTargets,
  formatTarget,
  cleanResource,
  requireFetch,
  codeIndent,
  getRootDir,
  existPath,
  resolve,
  generateTemplateFile,
  copyFile,
  setFileAuthority,
  readFile,
  initModuleConfig,
  hasOwn
} = require('./utils');
const { env } = require('./buildEnv');
const { rollup } = require('rollup');
const fs = require('fs');
const path = require('path');
const { compileFile, workerEnterFile } = require('./compiler');
const { Extractor, ExtractorConfig } = require('@microsoft/api-extractor');
const {
  DEFAULT_BUILD_PACKAGE,
  BUILD_SOURCE,
  API_TEMPLATE_NAME,
  ENTER_FILE,
  SOURCE_CONFIG_NAME
} = require('./constants');
initModuleConfig();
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
const rollupConfigPath = resolve(__dirname, '../rollup.config.js');
const rollupConfigCompilePath = resolve(
  __dirname,
  '../rollup.config.compile.js'
);

let moduleSource = {};

async function copyWorkerDTS(path) {
  if (!path) return false;
  const inputFile = resolve(process.cwd(), 'workers.d.ts');
  await setFileAuthority(inputFile);
  await setFileAuthority(path);
  await copyFile(inputFile, path);
}

async function createApiFile(rootPath, pkgName) {
  const inputFilePath = resolve(rootPath, BUILD_SOURCE, API_TEMPLATE_NAME);
  const outputFilePath = resolve(rootPath, pkgName, API_TEMPLATE_NAME);
  await cleanResource(outputFilePath);
  await generateTemplateFile(inputFilePath, {}, outputFilePath);
  return outputFilePath;
}

async function generateEnterFile(pkgName) {
  const rootPath = resolve(__dirname, `../${b}`);
  // const pkg = require(resolve(rootPath, pkgName, `package.json`));
  const inputFilePath = resolve(rootPath, BUILD_SOURCE, ENTER_FILE);
  const outputFilePath = resolve(rootPath, pkgName, 'index.js');
  await cleanResource(outputFilePath);
  await generateTemplateFile(
    inputFilePath,
    {
      // devjs: pkgName + '.esm-bundler.js',
      prodjs: pkgName + '.cjs-prod.js',
      devjs: pkgName + '.cjs.js'
    },
    outputFilePath
  );
  return outputFilePath;
}

async function apiExtractorGenerate(name) {
  const rootPath = path.resolve(__dirname, `../${b}`);
  const apiPath = await createApiFile(rootPath, name);
  const typesPath = path.resolve(rootPath, name, './dist/types');
  if (!existPath(typesPath)) return;
  const extractorConfig = ExtractorConfig.loadFileAndPrepare(apiPath);
  await cleanResource(apiPath);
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
    await cleanResource(typesPath);
  } else {
    console.error(
      `API Extractor completed with ${extractorResult.errorCount} errors
       and ${extractorResult.warningCount} warnings`
    );
  }
}

async function start() {
  // eslint-disable-next-line no-debugger
  debugger;
  await cleanResource(rollupConfigCompilePath);
  await compileFile(rollupConfigPath, rollupConfigCompilePath);
  await readModuleSource();
  await buildPackage(
    targets.length ? formatTarget(targets, rootDir) : defaultTargets
  );
  await cleanResource(rollupConfigCompilePath);
  console.log('build success!!!');
}

start();

async function buildPackage(targets = []) {
  for (let index = 0; index < targets.length; index++) {
    const target = targets[index];
    await build(target, sourceMap[target]);
  }
}

async function compile(configs) {
  if (!configs) return false;
  if (!Array.isArray(configs)) {
    configs = [configs];
  }
  for (let index = 0; index < configs.length; index++) {
    const config = configs[index];
    const bundle = await rollup(config);
    await bundle.write(config.output);
  }
}

async function buildWorker(target) {
  const pkgRoot = resolve(__dirname, `../${b}/${target}`);
  const pkg = require(resolve(pkgRoot, `./package.json`));
  const compilerWorker = pkg.buildOptions.worker;
  if (!compilerWorker) return;
  // copyWorkerDTS(resolve(pkgRoot, `dist`));
  const workFile = pkg.buildOptions.workerFile;
  const fileOut = resolve(pkgRoot, `./dist/${target}.worker.js`);
  const workerPath = await workerEnterFile(
    workFile,
    fileOut,
    pkg.buildOptions.name
  );
  await codeIndent(workerPath);
}
function getBuildOptions(target) {
  const pkg = require(resolve(__dirname, `../${b}/${target}/package.json`));
  return pkg.buildOptions || {};
}

function canCompilerApiExtractor(buildOptions) {
  if (hasOwn(buildOptions, 'language') && !buildOptions.language !== 'ts') {
    return false;
  }
  if (hasOwn(buildOptions, 'types') && !buildOptions.types) {
    return false;
  }
  return true;
}
function canCompilerEnterFile(buildOptions) {
  return !(
    hasOwn(buildOptions, 'createEnterFile') && !buildOptions.createEnterFile
  );
}
async function build(target, sourceMap) {
  // debugger;
  await env({ target, formats: '', sourceMap, b, rootDir });
  const configs = requireFetch(rollupConfigCompilePath).default;
  if (!Array.isArray(configs || !configs.length)) {
    throw new Error('unknow config file!!!');
  }
  await cleanResource(resolve(__dirname, `../${b}/${target}/dist`));
  await compile(configs);

  const buildOptions = getBuildOptions(target);

  await buildWorker(target);
  if (canCompilerApiExtractor(buildOptions)) {
    await apiExtractorGenerate(target);
  }
  if (canCompilerEnterFile(buildOptions)) {
    await generateEnterFile(target);
  }
}
async function readModuleSource() {
  if (!rootDir) return null;
  moduleSource = require(resolve(rootDir, BUILD_SOURCE, SOURCE_CONFIG_NAME));
}
