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
function log() {
  return {
    name: '@webdb/middle-log',
    model: 'pre',
    setup
  };
}
export default log;
