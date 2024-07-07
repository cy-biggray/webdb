const babel = require('@babel/core');
const fs = require('fs');
const { resolve } = require('path');
const path = require('path');
const { cleanResource, readFile } = require('./utils');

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

async function write(path, code) {
  return new Promise(resolve => {
    fs.writeFile(path, code, 'utf-8', (err, data) => {
      if (err) {
        throw new Error('compiler confiig file fail from write', err);
      }
      resolve(data);
    });
  });
}

async function compileFile(inputFilePath, outputFilePath) {
  try {
    cleanResource(outputFilePath);
    const result = await readFile(inputFilePath);
    const code = await compiler(result);
    await write(outputFilePath, code);
  } catch (error) {
    throw new Error('compiler config file fail', err);
  }
}

module.exports = {
  compileFile
};
