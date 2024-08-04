const babel = require('@babel/core');
const fs = require('fs');
const path = require('path');
const { cleanResource, readFile } = require('./utils');
const ejs = require('ejs');
const { write } = require('./utils');

const configFilePath = path.resolve(__dirname, '../rollup.config.js');

async function compiler(source) {
  return new Promise(resolve => {
    babel.transform(
      source,
      {
        presets: [['@babel/preset-env']],
        plugins: ['@babel/plugin-transform-runtime'],
        filename: configFilePath,
        ast: true,
        code: true
      },
      (err, result) => {
        if (err) {
          throw new Error('transform config file fail', err);
        }
        resolve(result.code);
      }
    );
  });
}

async function compileFile(inputFilePath, outputFilePath) {
  try {
    cleanResource(outputFilePath);
    const result = await readFile(inputFilePath);
    const code = await compiler(result);
    await write(outputFilePath, code);
  } catch (error) {
    throw new Error('compiler config file fail', error);
  }
}

async function workerEnterFile(filePath = '', outPath = '', pckName = '') {
  return new Promise((resolve, reject) => {
    if (!outPath) return reject(new Error('The params invalid'));
    const file = path.resolve(process.cwd(), './worker.ejs');
    ejs.renderFile(
      file,
      { requirePath: filePath, coreMethod: pckName },
      function (err, code) {
        if (err) {
          return reject(new Error('generator worker file fail'));
        }
        fs.writeFileSync(outPath, code);
        resolve(outPath);
      }
    );
  });
}

module.exports = {
  compileFile,
  workerEnterFile,
  write
};
