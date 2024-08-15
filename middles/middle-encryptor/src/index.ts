import { get, isObject, isRequestContext, MiddleContext } from '@webdb/shared';

function processRequest(context: MiddleContext) {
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
    name: '@webdb/middle-encryptor',
    model: 'pre',
    setup
  };
}
export default parseSql;
