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
const tspegjs = require('ts-pegjs');
const peggy = require('peggy');
const { STATUS } = require('@dswda/service-utils/constants');
const { exec } = require('@dswda/service-utils/fs');
(async () => {
  const config = require('../pffe.config');
  const pegPath = getAbsolutePath(config.outputFile);
  const source = readFileSync(pegPath);
  const filePath = pegPath.split('/').slice(0, -1).join('/') + '/parser.ts';
  try {
    const parser = peggy.generate(source, {
      format: 'commonjs',
      output: 'source',
      plugins: [tspegjs]
      // dependencies: {
      //   BigInt: 'big-integer' // 依赖项
      // }
    });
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
