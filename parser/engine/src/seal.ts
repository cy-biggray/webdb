import { writeFileSync } from 'fs';
import { Assert, AssertNeedCodeMap, Graph, Options } from '.';

function seal(graph: Graph, options: Options) {
  debugger;
  const { outputFile } = options;
  const assert = graph[0];
  const importCode = assert.importDepNeedCodeMap;
  deleteImport(assert);
  if (!importCode || !importCode.size) {
    write(assert.code, outputFile);
    return true;
  }
  mergeCode(assert);
  write(assert.code, outputFile);
}

function deleteImport(assert: Assert) {
  const dependence = assert.dependencies;
  let code = assert.code;
  if (!dependence || !dependence.length) return true;
  for (let len = dependence.length - 1; len >= 0; len--) {
    const depInfo = dependence[len];
    const location = depInfo.location;
    code =
      code.slice(0, location.start.offset) +
      code.slice(location.start.offset, location.end.offset);
  }
  assert.code = code;
}

function write(code: string, outputFile: string) {
  writeFileSync(outputFile, code, 'utf-8');
}

function mergeCode(assert: Assert) {
  const importCode = assert.importDepNeedCodeMap!;
  const ruleCode = assert.ruleCode;
  const codeMap = new Map();
  for (const [key, value] of importCode) {
    if (ruleCode?.has(key)) {
      continue;
    }
    getDepRules(value);
  }
  function getDepRules(ruleMap: AssertNeedCodeMap | null) {
    if (!ruleMap) return;
    for (const [key, value] of ruleMap) {
      if (ruleCode?.has(key)) {
        continue;
      }
      if (codeMap.has(key)) {
        continue;
      }
      codeMap.set(key, value);
    }
  }
  if (!codeMap.size) return true;
  let code = assert.code;
  for (const [key, value] of codeMap) {
    const { code: fragmentCode } = value || {};
    if (!fragmentCode) continue;
    code += '\n' + fragmentCode;
  }
  assert.code = code;
}

export { seal };
