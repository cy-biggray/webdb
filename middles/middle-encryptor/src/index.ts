import { isRequestContext, MiddleContext } from '@dswda/shared';

type MiddlewareNext = () => unknown;

function processRequest(context: MiddleContext) {
  return context;
}

function setup(context: MiddleContext, next: MiddlewareNext) {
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
