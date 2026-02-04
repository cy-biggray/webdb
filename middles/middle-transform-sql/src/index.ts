import { Context, isRequestContext, MiddleContext } from '@dswda/shared';

function processRequest(context: MiddleContext) {
  return context;
}

export type TransformSQLOption = {
  type: string;
  parm: any;
};

function setup(context: Context, next: Function) {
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
