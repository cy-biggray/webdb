import {
  Context,
  get,
  isObject,
  isRequestContext,
  MiddleContext
} from '@dswda/shared';
import Sql from './sqlite';
import { collectionMethodNames } from '@dswda/types';

function processRequest(context: MiddleContext) {
  const contextResult = get(context, 'result', {});
  const param = get(contextResult, 'data', '');
  const type = get(contextResult, 'type', '');

  if (!param || type !== 'sql') return context;
  const parse = new Sql();
  const { type: sqlType, data } = parse.parse(param);
  if (!sqlType || !data || !isObject(data)) throw new Error('parse sql fail');
  context.result = {
    type: sqlType as collectionMethodNames,
    data
  };
  return context;
}

function setup(context: Context, next: Function) {
  if (!isRequestContext(context.request)) {
    next();
  }
  processRequest(context.request);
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
