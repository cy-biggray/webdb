import { Context, isRequestContext, MiddleContext } from '@dswda/shared';

type MiddlewareNext = () => unknown;

function processRequest(context: MiddleContext) {
  return context;
}

export type TransformSQLOption = {
  type: string;
  parm: unknown;
};

function setup(context: Context, next: MiddlewareNext) {
  const { request } = context;
  if (!request || !isRequestContext(request)) {
    return next();
  }
  processRequest(request);
  next();
}
function parseSql() {
  return {
    name: '@dswda/middle-transform-sql',
    model: 'pre',
    setup
  };
}
export default parseSql;
