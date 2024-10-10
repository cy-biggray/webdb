const {
  getAbsolutePath,
  writeSync,
  readFileSync
} = require('@dswda/pffe/compiler-utils');

const peggy = require('peggy');

const config = require('../pffe.config');

const pegPath = getAbsolutePath(config.outputFile);
const source = readFileSync(pegPath);
const parser = peggy.generate(source, {
  format: 'commonjs',
  output: 'source',
  dependencies: {
    BigInt: 'big-integer'
  }
});

writeSync(pegPath.split('/').slice(0, -1).join('/') + '/parser.js', parser);
