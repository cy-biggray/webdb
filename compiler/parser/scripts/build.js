const {
  getAbsolutePath,
  writeSync,
  readFileSync
} = require('@dswda/pffe/compiler-utils');

const peggy = require('peggy');
const tspegjs = require('ts-pegjs');

const config = require('../pffe.config');

const pegPath = getAbsolutePath(config.outputFile);
const source = readFileSync(pegPath);
const parser = peggy.generate(source, {
  format: 'commonjs',
  output: 'source',
  plugins: [tspegjs],
  tspegjs: {
    customHeader: "// import lib\nimport { Lib } from 'mylib';" // 自定义头部
  }
  // dependencies: {
  //   BigInt: 'big-integer' // 依赖项
  // }
});

writeSync(pegPath.split('/').slice(0, -1).join('/') + '/parser.js', parser);
// execSync('npm run t -- -project tsconfig.json -outDir ../build/parser.d.ts');
// execSync('npm run t');
