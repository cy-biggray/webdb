import { isRequestContext, MiddleContext } from '@dswda/shared';

type MiddlewareNext = () => unknown;

function processRequest(context: MiddleContext) {
  return context;
}

function setup(context: MiddleContext, next: MiddlewareNext) {
  if (!isRequestContext(context)) {
    // 修复：添加 return 防止继续执行
    return next();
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
