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
function decrypt() {
  return {
    name: '@webdb/middle-decrypt',
    model: 'pre',
    setup
  };
}
export default decrypt;
