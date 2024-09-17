import { ast, compiler } from 'peggy';

function consumesTrue() {
  return true;
}
function consumesFalse() {
  return false;
}

/**
 * visitor  https://github.com/peggyjs/peggy/blob/main/lib/compiler/visitor.js
 * 修改vistor  支持async
 *
 * Simple AST node visitor builder.
 */
const visitor = {
  build(functions) {
    async function visit(node, ...args) {
      return await functions[node.type](node, ...args);
    }

    function visitNop() {
      // Do nothing.
    }

    async function visitExpression(node, ...args) {
      return await visit(node.expression, ...args);
    }

    function visitChildren(property) {
      return async function (node, ...args) {
        for (let index = 0; index < node[property].length; index++) {
          const child = node[property][index];
          await visit(child, ...args);
        }
      };
    }

    const DEFAULT_FUNCTIONS = {
      async grammar(node, ...args) {
        for (const imp of node.imports) {
          await visit(imp, ...args);
        }

        if (node.topLevelInitializer) {
          if (Array.isArray(node.topLevelInitializer)) {
            for (const tli of node.topLevelInitializer) {
              await visit(tli, ...args);
            }
          } else {
            await visit(node.topLevelInitializer, ...args);
          }
        }

        if (node.initializer) {
          if (Array.isArray(node.initializer)) {
            for (const init of node.initializer) {
              await visit(init, ...args);
            }
          } else {
            await visit(node.initializer, ...args);
          }
        }

        // node.rules.forEach(rule => visit(rule, ...args));
        for (let index = 0; index < node.rules.length; index++) {
          const rule = node.rules[index];
          await visit(rule, ...args);
        }
      },

      grammar_import: visitNop,
      top_level_initializer: visitNop,
      initializer: visitNop,
      rule: visitExpression,
      named: visitExpression,
      choice: visitChildren('alternatives'),
      action: visitExpression,
      sequence: visitChildren('elements'),
      labeled: visitExpression,
      text: visitExpression,
      simple_and: visitExpression,
      simple_not: visitExpression,
      optional: visitExpression,
      zero_or_more: visitExpression,
      one_or_more: visitExpression,
      async repeated(node, ...args) {
        if (node.delimiter) {
          await visit(node.delimiter, ...args);
        }

        return await visit(node.expression, ...args);
      },
      group: visitExpression,
      semantic_and: visitNop,
      semantic_not: visitNop,
      rule_ref: visitNop,
      library_ref: visitNop,
      literal: visitNop,
      class: visitNop,
      any: visitNop
    };

    Object.keys(DEFAULT_FUNCTIONS).forEach(type => {
      if (!Object.prototype.hasOwnProperty.call(functions, type)) {
        functions[type] = DEFAULT_FUNCTIONS[type];
      }
    });

    return visit;
  }
};

const DEFAULT_VISITOR_NONE = {
  simple_and: consumesFalse,
  simple_not: consumesFalse,
  optional: consumesFalse,
  zero_or_more: consumesFalse,
  semantic_and: consumesFalse,
  semantic_not: consumesFalse,
  library_ref() {
    // No way to know for external rules.
    return false;
  },
  literal(node) {
    return node.value !== '';
  },

  class: consumesTrue,
  any: consumesTrue
};

function createVisitor(
  grammer: ast.Grammar,
  options: Record<string, Function> = DEFAULT_VISITOR_NONE,
  args: Record<string, any> = {}
) {
  const consumes = compiler.visitor.build(options);
  return consumes(grammer, args);
}
export { createVisitor, visitor };
