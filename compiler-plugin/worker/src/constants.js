const workerReg = /\s*new\s+Worker\(\)\s*/g;
const importReg = /import\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];/g;
const commonReg =
  /(var|let|const)\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];?/g;
const placeholderWorker = '__dswda_webworker_placeholder_worker_function_url__';
const regExpCharactersRegExp = /[\\^$.*+?()[\]{}|]/g;
const escapeRegExpCharacters = str =>
  str.replace(regExpCharactersRegExp, '\\$&');
const DEFAULT_SUFFIX = ['.js', '.jsx', '.ts', '.mjs'];
const prefix = 'webworker::';
const placeholderCompilerCodeBackquoteRepalce = '__BACKTICK__';
const regWorkerUrl = new RegExp(
  `(?:['"])` + placeholderWorker + `\\d+(?:['"])`
);
// const regWorkerUrl = new RegExp(placeholderWorker + `\\d+`);

module.exports = {
  placeholderCompilerCodeBackquoteRepalce,
  commonReg,
  workerReg,
  importReg,
  placeholderWorker,
  regExpCharactersRegExp,
  escapeRegExpCharacters,
  DEFAULT_SUFFIX,
  prefix,
  regWorkerUrl
};
