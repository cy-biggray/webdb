import { Assert, DependenceParent, DependenceWhatType, Graph, assert } from '.';
import ParseRuleTree from './parser/ParserRuleTree';

const mergeCode = ``;

function bundle(graph: Graph) {
  debugger;
  for (let index = 0; index < graph.length; index++) {
    const assert = graph[index];
    console.log('lxh---assert::::', assert);
    fetchParentDependenceCode(assert);
  }
  return graph;
}

function fetchParentDependenceCode(assert: Assert) {
  let code = ``;
  if (!assert.parent) return code;
  const parents = assert.parent;
  if (!parents || !parents.length) return;
  for (let index = 0; index < parents.length; index++) {
    const parentInfo = parents[index];
    parseParent(parentInfo);
  }
  function parseParent(parent: DependenceParent) {
    const parentImport = parent.import;
    for (let index = 0; index < parentImport.length; index++) {
      const pIm = parentImport[index];
      if (pIm.type === DependenceWhatType.DEFAULT) {
        // todo... 暂不支持default引入。 eg: import test from './test.pffe';
        continue;
      }
      if (pIm.type === DependenceWhatType.BINDING) {
        if (!assert.ruleCode) continue;
        const content = assert.ruleCode
          .filter(codeInfo => codeInfo[pIm.binding])
          .pop();
        // github.com/srTobi
        if (!content) continue;
        code += content[pIm.binding];
        parseRuleDependence(assert, pIm.binding);
      }
    }
    if (assert.dependencies) {
      // todo....
    }
  }
}

// 解析rule依赖的代码
function parseRuleDependence(assert: Assert, ruleName: string) {
  const rules = assert.grammer.rules;
  if (!rules || !rules.length) return '';
  const ruleInfo = rules.filter(rule => rule.name === ruleName).pop();
  if (!ruleInfo) return '';
  const parseRuleInfo = new ParseRuleTree(ruleInfo).parse();
}

export default bundle;
