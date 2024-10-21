const STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning'
};

const workerCodeName = '__worker_code_storage__';
const workerCodeClosingNote = `// ${workerCodeName} note!!!`;
const workerDefaultUrlName = `__worker_default_url__`;
const workerCreateFunctionParam = '__worker_create_function_param_url';
module.exports = {
  STATUS,
  workerCodeName,
  workerCodeClosingNote,
  workerDefaultUrlName,
  workerCreateFunctionParam
};
