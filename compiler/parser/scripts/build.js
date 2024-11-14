const {
  readFile,
  message,
  copyFile,
  cleanResource,
  readdir,
  resolve,
  getAbsolutePath,
  writeSync,
  readFileSync
} = require('@dswda/service-utils');
const args = require('minimist')(process.argv.slice(2));
const tspegjs = require('ts-pegjs');
const peggy = require('peggy');
const { STATUS } = require('@dswda/service-utils/constants');
const { exec } = require('@dswda/service-utils/fs');
(async () => {
  const config = require('../pffe.config');
  const pegPath = getAbsolutePath(config.outputFile);
  const source = readFileSync(pegPath);
  const filePath = pegPath.split('/').slice(0, -1).join('/') + '/parser.ts';
  const plugins = [tspegjs];
  const format = args.format || 'commonjs';
  const output = args.output || 'source';
  if (!args.disableConfigurable) {
    plugins.push(require('./pegcode'));
  }
  try {
    const parser = peggy.generate(source, { format, output, plugins });
    writeSync(filePath, parser);
    await exec('npm run t');
    const tsCompilerFileRootPath = resolve(__dirname, '../tsbuild');
    const buildRootPath = resolve(__dirname, '../build');
    const tsCompilerFilePath = resolve(tsCompilerFileRootPath, 'parser.js');
    const tsFileCode = await readFile(tsCompilerFilePath);
    const miniSource = require('terser').minify_sync(tsFileCode);
    writeSync(resolve(buildRootPath, 'parser-mini.js'), miniSource.code);

    const files = readdir(tsCompilerFileRootPath);
    for (let index = 0; index < files.length; index++) {
      const filename = files[index];
      const fileMiniName = filename.replace(
        /([\w\W]+)\.d\.ts$/,
        '$1-mini.d.ts'
      );
      await copyFile(
        resolve(tsCompilerFileRootPath, filename),
        resolve(buildRootPath, fileMiniName)
      );
    }
    await cleanResource(tsCompilerFileRootPath);
  } catch (error) {
    message('parser compiler fail error: ' + error, STATUS.ERROR);
    process.exit(1);
  }
})();
