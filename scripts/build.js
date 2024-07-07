const minimist = require('minimist');
const execa = require('execa');
const args = minimist(process.argv.slice(2));
const {
  defaultTargets,
  formatTarget,
  cleanResource,
  requireFetch
} = require('./utils');
const { env } = require('./buildEnv');
const { rollup } = require('rollup');
const fs = require('fs');
const path = require('path');
const { compileFile } = require('./compiler');
const { Extractor, ExtractorConfig } = require('@microsoft/api-extractor');

const targets = args._;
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
  const rootPath = path.resolve(__dirname, `../packages/${name}`);
  const inputFilePath = rootPath + '/api-extractor.json';
  const typesPath = path.resolve(rootPath, './dist/types');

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
    log.error('API Extractor not find index.d.ts');
    return;
  }

  if (extractorResult.succeeded) {
    fs.rm(typesPath, { recursive: true }, err => {
      if (err) {
        console.log('del types fail', err);
      } else {
        console.log('completex api successfully!!!', err);
      }
    });
  } else {
    log.error(
      `API Extractor completed with ${extractorResult.errorCount} errors` +
        ` and ${extractorResult.warningCount} warnings`
    );
  }
}

async function start() {
  await cleanResource(rollupConfigCompilePath);
  await compileFile(rollupConfigPath, rollupConfigCompilePath);
  await buildAll(targets.length ? formatTarget(targets) : defaultTargets);
  await cleanResource(rollupConfigCompilePath);
}

start();

async function buildAll(targets = []) {
  for (let index = 0; index < targets.length; index++) {
    const target = targets[index];
    await build(target, sourceMap[target]);
  }
}

async function build(target, sourceMap) {
  await env({ target, formats: '', sourceMap });
  let a = requireFetch(rollupConfigCompilePath);
  const configs = requireFetch(rollupConfigCompilePath).default;
  if (!Array.isArray(configs || !configs.length)) {
    throw new Error('unknow config file!!!');
  }
  await cleanResource(path.resolve(__dirname, `../packages/${target}/dist`));
  for (let index = 0; index < configs.length; index++) {
    const config = configs[index];
    const bundle = await rollup(config);
    await bundle.write(config.output);
  }

  await apiExtractorGenerate(target);
}

// execa(
//   'rollup',
//   [
//     '-c',
//     '--environment',
//     [`TARGET:${target}`, `FORMATS:${formats}`, `SOURCEMAP:${!!sourceMap}`]
//       .filter(Boolean)
//       .join(',')
//   ],
//   {
//     stdio: 'inherit'
//   }
// );
