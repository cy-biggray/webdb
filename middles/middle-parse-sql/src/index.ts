import { get, isObject, isRequestContext, MiddleContext } from '@webdb/shared';
import Sql from './sqlite';

function processRequest(context: MiddleContext) {
  const contextResult = get(context, 'result', {});
  const param = get(contextResult, 'data', '');
  const type = get(contextResult, 'type', '');

  if (!param || type !== 'sql') return context;
  const parse = new Sql();
  const { type: sqlType, data } = parse.parse(param);
  if (!sqlType || !data || !isObject(data)) throw new Error('parse sql fail');
  context.result.data = data;
  return context;
}

function setup(context: MiddleContext, next: Function) {
  if (!isRequestContext(context)) {
    next();
  }
  processRequest(context);
  next();
}
function parseSql() {
  return {
    name: '@webdb/middle-parse-sql',
    model: 'pre',
    setup
  };
}
export default parseSql;
