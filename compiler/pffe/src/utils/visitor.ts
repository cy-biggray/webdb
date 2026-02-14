import { ast, compiler } from 'peggy';

type VisitorOptions = Parameters<typeof compiler.visitor.build>[0];
type VisitorArgs = Record<string, unknown>;

function consumesTrue() {
  return true;
}
function consumesFalse() {
  return false;
}

const DEFAULT_VISITOR_NONE = {
  simple_and: consumesFalse,
  simple_not: consumesFalse,
  optional: consumesFalse,
  zero_or_more: consumesFalse,
  semantic_and: consumesFalse,
  semantic_not: consumesFalse,
  library_ref() {
    return false;
  },
  literal(node: ast.Literal) {
    return node.value !== '';
  },

  class: consumesTrue,
  any: consumesTrue
};

function createVisitor(
  grammar: ast.Grammar,
  options: VisitorOptions = DEFAULT_VISITOR_NONE,
  args: VisitorArgs = {}
) {
  const consumes = compiler.visitor.build(options);
  return consumes(grammar, { ...args, visitor: consumes });
}
export { createVisitor };
