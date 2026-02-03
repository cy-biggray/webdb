import { Context, get, isRequestContext, MiddleContext } from '@dswda/shared';
import Parser from '@dswda/parser';

function processRequest(context: MiddleContext) {
  const contextResult = get(context, 'result', {});
  const param = get(contextResult, 'data', '');
  const type = get(contextResult, 'type', '');

  if (!param || type !== 'sql') return context;
  let parseOptions = {};
  try {
    parseOptions = Parser.parse(param);
  } catch (error) {
    throw new Error('parse sql fail');
  }
  context.result = {
    type,
    data: parseOptions
  };
  return context;
}

function setup(context: Context, next: Function) {
  if (!context.request) {
    return next();
  }
  if (!isRequestContext(context.request!)) {
    return next();
  }
  processRequest(context.request!);
  next();
}
function parseSql() {
  return {
    name: '@dswda/middle-parse-sql',
    model: 'pre',
    setup
  };
}
export default parseSql;
