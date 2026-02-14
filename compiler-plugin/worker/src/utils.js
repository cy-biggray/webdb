const { normalizePath } = require('@rollup/pluginutils');
const { get } = require('lodash');
const { resolve } = require('../../../scripts/utils');
const Dependence = require('./Dependence');

const matchAll = String.prototype.matchAll;
const workerRegFactory = function (name) {
  return RegExp(`\\s*new\\s+${name}\\(\\)\\s*`, 'g');
};

function serializeBuffer(buffer) {
  if (!(buffer instanceof Buffer)) return false;
  if (buffer instanceof Uint8Array) return buffer.join(',');
  if (buffer instanceof ArrayBuffer) {
    const uint8 = new Uint8Array(buffer);
    return uint8.join(',');
  }
  const uint8 = new Uint8Array(buffer.buffer);
  if (!uint8) return false;
  return uint8.join(',');
}
function resolveAbsolutePath(path, dep = new Dependence()) {
  if (path.startsWith('./')) {
    return resolve(path, dep.resolve || '');
  }
  if (path.startsWith('/')) {
    return path;
  }
  if (path.startsWith('@')) {
    const scopePath = dep.findAlia(path.split('/').shift());
    if (!scopePath) return resolve(path.slice(1), dep.resolve || '');
    return resolve(path.slice(1), scopePath);
  }
  return path;
}
function createParsingRules(dep) {
  let rule = null;
  function normalizeOption(match) {
    if (!match) return null;
    const param = {
      handler: match[1],
      from: match[2],
      input: match.slice(-1)[0],
      workerPath: ''
    };
    if (dep.hasParseFn) {
      const option = dep.parseFn(param);
      return Object.assign(match, {
        handler: get(option, 'handler', ''),
        from: get(option, 'from', ''),
        input: get(option, 'input', ''),
        workerPath: get(option, 'workerPath', '')
      });
    }
    param.from = resolveAbsolutePath(normalizePath(param.from), dep);
    return Object.assign(match, param);
  }
  function parser(code) {
    if (rule) return normalizeOption(rule.exec(code));
    rule = AnalyzeTheIntroductionRules(code, dep);
    return normalizeOption(rule.exec(code));
  }
  return parser;
}
function AnalyzeTheIntroductionRules(code, dep) {
  if (!code) return null;
  if (code.match(dep.importReg)) {
    return dep.importReg;
  }
  if (code.match(dep.commonReg)) {
    return dep.commonReg;
  }
  return null;
}

module.exports = {
  createParsingRules,
  AnalyzeTheIntroductionRules,
  matchAll,
  workerRegFactory,
  serializeBuffer
};
