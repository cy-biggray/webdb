import { get, isObject, isRequestContext, MiddleContext } from '@dswda/shared';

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
    name: '@dswda/middle-decrypt',
    model: 'pre',
    setup
  };
}
export default decrypt;
