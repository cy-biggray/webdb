/**
 * 内部定制化插件,不适用于通用项目
 */
const path = require('path');
const fs = require('fs');
const { readFile } = require('../utils');
const { normalizePath } = require('@rollup/pluginutils');

const fileReg = /^webworker::@dswda\//;

function replaceAbsolutePath(filePath = '') {
  let replacePath = '';
  let dir = '';
  if (!filePath || !fileReg.test(filePath)) return { path, dir };
  const absolutePath = path.resolve(process.cwd(), './packages/') + '\\';
  const packageName = filePath.replace(fileReg, '');
  // dir = path.resolve(
  //   filePath.replace(fileReg, absolutePath).replace(/\//g, '\\')
  // );
  dir = filePath.replace(fileReg, absolutePath);
  replacePath = path.resolve(dir, './src/index.ts');
  return { path: normalizePath(replacePath), dir, packageName };
}

async function pathToBase64(filePath = '') {
  const buffer = await readFile(filePath, null);
  const base64 = buffer.toString('base64');
  return base64;
}

async function mergeFileToBase64() {
  const filePathList = Array.from(arguments);
  let mergedContent = '';
  for (let index = 0; index < filePathList.length; index++) {
    const filePath = filePathList[index];
    const content = await fs.promises.readFile(filePath, 'utf8');
    mergedContent += content;
  }
  const buffer = Buffer.from(mergedContent, 'utf8');
  const base64 = buffer.toString('base64');
  return base64;
}

const webWorkerPlugin = function (options) {
  return {
    name: 'esbuild-plugin-webworker',
    setup(build) {
      build.onResolve({ filter: fileReg }, async args => {
        let filePath = args.path;
        const parsePath = replaceAbsolutePath(filePath);
        if (!options.worker) {
          filePath = parsePath.path;
          return {
            path: filePath,
            namespace: 'file'
          };
        }
        return {
          path: args.path,
          namespace: 'webWorker',
          pluginData: Object.assign({}, { importer: args.importer }, parsePath)
        };
      });
      build.onLoad({ filter: /.*/, namespace: 'webWorker' }, async args => {
        if (!options.worker) return undefined;
        const {
          pluginData: { dir, packageName }
        } = args;
        const workerEnterFilePath = normalizePath(
          path
            .resolve(dir, `./dist/${packageName}.worker.js`)
            .replace(/\\/g, '\\')
        );
        const methodCorePath = normalizePath(
          path.resolve(dir, `./dist/${packageName}.global.js`)
        );
        const base64 = await mergeFileToBase64(
          methodCorePath,
          workerEnterFilePath
        );
        return {
          contents: `
          function base64ToArrayBuffer(base64) {
            const binaryString = window.atob(base64);
            const len = binaryString.length;
            const bytes = new Uint8Array(len);
            for (let index = 0; index < len; index++) {
              bytes[index] = binaryString.charCodeAt(index);
            }
            return bytes.buffer;
          }
          const arrayBuffer = base64ToArrayBuffer('${base64}');
          const blob = new Blob([arrayBuffer], { type: 'text/javascript' });
          let url = URL.createObjectURL(blob);
          export default class {
                constructor() {
                    let worker = new Worker(url);
                    URL.revokeObjectURL(url);
                    return worker;
                }
          }

          `
        };
      });
    }
  };
};

module.exports = {
  webWorkerPlugin
};
