import { ast } from 'peggy';
import { has } from 'lodash';

const parseFiledList = ['expression', 'alternatives', 'elements'];

const parseFiledMap = new Map();

parseFiledList.forEach(field => parseFiledMap.set(field, field));

const baseType = [
  'any',
  'class',
  'literal',
  'library_ref',
  'semantic_not',
  'semantic_and'
];

const baseTypeMap = new Map();
baseType.forEach(type => baseTypeMap.set(type, type));

export const dependenceList: Array<string> = []; // rule依赖的所有 rule name
export const dependenceMap = new Map(); // rule依赖的所有 rule name map

class ParseRuleTree {
  rule: ast.Rule;
  constructor(rule: ast.Rule) {
    this.rule = rule;
  }

  parse() {
    const expression = this.rule.expression;
    if (!expression) {
      // 不存在的rule ast.rule
      //   dependenceMap.set(this.rule.expression, false);
      return false;
    }
    dependenceMap.set(this.rule.name, false);
    if (baseTypeMap.has(expression.type)) {
      //   dependenceMap.set(this.rule.name, false);
      return false;
    }
    this.parseRuleExpression(expression);
    return dependenceList;
  }

  parseTheRuleAccordingToField(field: string, rule: ast.Rule) {
    if (field === 'expression') {
      return this.parseRuleExpression(rule.expression);
    }
  }

  parseRuleElements(elements: Array<ast.Element>) {
    for (let index = 0; index < elements.length; index++) {
      const element = elements[index];
      if (element.type === 'rule_ref') {
        if (dependenceMap.get(element.name)) {
          continue;
        }
        dependenceMap.set(element.name, element.name);
        dependenceList.push(element.name);
        continue;
      }
      if (!has(element, 'expression')) {
        // todo... 校验base ttype
        // dependenceMap.set(this.rule.name, false);
        // return false;
        continue;
      }
      this.classificationAnalysis((element as ast.Labeled).expression);
    }
  }

  parseRuleAlternatives(alternatives: Array<ast.Alternative>) {
    for (let index = 0; index < alternatives.length; index++) {
      const alternative = alternatives[index];
      if (alternative.type === 'rule_ref') {
        if (dependenceMap.has(alternative.name)) continue;
        dependenceMap.set(alternative.name, alternative.name);
        dependenceList.push(alternative.name);
        continue;
      }
      if (!has(alternative, 'expression')) {
        // dependenceMap.set(this.rule.name, false);
        continue;
      }
      this.classificationAnalysis((alternative as ast.Action).expression);
    }
  }

  classificationAnalysis(
    rule: ast.Expression | ast.Named | ast.Alternative | ast.Element
  ) {
    if (rule.type === 'rule_ref') {
      if (dependenceMap.has(rule.name)) return false;
      dependenceMap.set(rule.name, rule.name);
      dependenceList.push(rule.name);
      return true;
    }
    if (has(rule, 'expression')) {
      // ast.Action | ast.Labeled | ast.Prefixed | ast.Primary? | ast.Repeated | ast.Suffixed
      return this.parseRuleExpression((rule as ast.Action).expression);
    }
    // ast.Choice
    if (has(rule, 'alternatives')) {
      return this.parseRuleAlternatives((rule as ast.Choice).alternatives);
    }
    // ast.Sequence
    if (has(rule, 'elements')) {
      return this.parseRuleElements((rule as ast.Sequence).elements);
    }
  }

  parseRuleExpression(expression: ast.Expression | ast.Named) {
    if (expression.type === 'rule_ref') {
      if (dependenceMap.has(expression.name)) return false;
      dependenceMap.set(expression.name, expression.name);
      dependenceList.push(expression.name);
      return true;
    }
    if (!has(expression, 'expression')) {
      return false;
    }
    this.classificationAnalysis((expression as ast.Action).expression);
  }
}
export default ParseRuleTree;
