import { isRequestContext, MiddleContext } from '@dswda/shared';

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
/**
 * @public
 */
function log() {
  return {
    name: '@dswda/middle-log',
    model: 'pre',
    setup
  };
}
export default log;
