/**
 * 内部定制化插件,不适用于通用项目
 */
const MagicString = require('magic-string');
const matchAll = String.prototype.matchAll;
const workerRegFacyory = function (name) {
  return RegExp(`\\s*new\\s+${name}\\(\\)\\s*`, 'g');
};

const workerReg = /\s*new\s+Worker\(\)\s*/g;
const importReg = /import\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];/g;
const prefix = 'webworker::';
const urlScheme = new RegExp(prefix);

module.exports = function (enterOption) {
  return {
    name: 'rollup-plugin-webworker',
    options(config) {
      console.log('lxh---options', config, enterOption);
    },
    async resolveId(importee, importer) {
      if (!urlScheme.test(importee)) return;
      const path = importee.slice(prefix.length);
      const resolveId = await this.resolve(path, importer);
      if (!resolveId) {
        throw Error(`Cannot find module '${path}' from '${importer}'`);
      }
      const newId = resolveId.newId;
      return prefix + newId;
    },
    async transform(code, id) {
      const sm = new MagicString(code);
      let importMatch;
      let importName = '';
      let fromPath = '';
      let pckName = '';
      while ((importMatch = importReg.exec(code)) !== null) {
        importName = importMatch[1];
        fromPath = importMatch[2];
        pckName = fromPath.split('/').pop();
        sm.remove(importMatch.index, importMatch.index + importMatch[0].length);
      }

      let match;
      const codeReg = workerRegFacyory(importName);
      while ((match = codeReg.exec(code)) !== null) {
        const matchStart = match.index;
        const matchEnd = match.index + match[0].length;
        // const newFN = `
        //       new Worker('${fromPath}/${pckName}.worker.js')`;
        const newFN = `
        new Worker('../../${pckName}/dist/${pckName}.worker.js')`;
        sm.overwrite(matchStart, matchEnd, newFN);
      }
      return {
        code: sm.toString(),
        map: sm.generateMap()
      };
    }
  };
};
