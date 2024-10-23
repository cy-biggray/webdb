import { Context, isRequestContext, MiddleContext } from '@dswda/shared';
import { isSql } from 'packages/core/src/utils';
import { transformSQL } from './transform/transform';

function processRequest(context: MiddleContext) {
  return context;
}

export type TransformSQLOption = {
  type: string;
  parm: any;
};

export type ReturnType = {
  type: string;
  data: any;
};

function processStoreAcceptSqlRequest<T>(type: string, data: T): ReturnType {
  if (isSql(data)) return { type, data };
  const {
    type: code,
    result: sql,
    message
  } = transformSQL({
    type,
    parm: data
  } as TransformSQLOption);
  if (code !== 0) {
    let errTip = `sql parse fail, code: ${code}`;
    if (message) {
      errTip += ' message: ' + message;
    }
    throw new Error(errTip);
  }
  return { type, data: sql![0] };
}

function setup(context: Context, next: Function) {
  if (!isRequestContext(context.request)) {
    next();
  }
  processRequest(context.request);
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
