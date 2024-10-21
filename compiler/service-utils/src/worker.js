const { readFileSync, existPath, message, writeSync } = require('.');
const {
  workerCodeClosingNote,
  workerCodeName,
  STATUS
} = require('./constants');
const workerCodeReg = new RegExp(
  `${workerCodeName}\\s*=\\s*[\\w\\W]+\\s+${workerCodeClosingNote}`
);

function removeWorkerCode(filePath = '') {
  if (!existPath(filePath)) {
    throw new Error('The file path is incorrect,filepath:' + filePath);
  }
  try {
    const file = readFileSync(filePath);
    const replaceCode = `${workerCodeName}=arguments[0]`;
    const code = file.replace(workerCodeReg, replaceCode);
    writeSync(filePath, code);
  } catch (error) {
    message(`file read failure,filePath:${filePath}`, STATUS.ERROR);
  }
}

module.exports = { removeWorkerCode };
