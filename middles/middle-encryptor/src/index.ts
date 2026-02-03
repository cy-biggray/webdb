import { get, isObject, isRequestContext, MiddleContext } from '@dswda/shared';

function processRequest(context: MiddleContext) {
  return context;
}

function setup(context: MiddleContext, next: Function) {
  if (!isRequestContext(context)) {
    return next();
  }
  processRequest(context);
  next();
}
function parseSql() {
  return {
    name: '@dswda/middle-encryptor',
    model: 'pre',
    setup
  };
}
export default parseSql;
