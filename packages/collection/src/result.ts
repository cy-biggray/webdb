import { ResultType, ResultCode } from './enum';
import {
  clone,
  hasOwn,
  isFunction,
  isObject,
  noop,
  promise,
  promiseNoop
} from '@dswda/shared';
import { ResultDDLType, ResultDMLType, ResultDQLType } from './types/result';

export type resultCollectType = ResultDDLType | ResultDMLType | ResultDQLType;

const resultDDL: ResultDDLType = {
  data: {
    type: ResultCode.SUCCESS,
    result: undefined
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

const resultDQL: ResultDQLType = {
  data: {
    type: ResultCode.SUCCESS,
    result: []
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

// result应该是一个bool
const resultDML = {
  data: {
    type: ResultCode.SUCCESS,
    result: []
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

export function resultFactory(type: ResultType) {
  let result: resultCollectType;
  switch (type) {
    case ResultType.DDL:
      result = resultDDL;
      break;
    case ResultType.DQL:
      result = resultDQL;
      break;
    case ResultType.DML:
      result = resultDML;
      break;
  }
  return clone(result);
}

// @modifyeResult
export const resultCB = (
  type: ResultType,
  fn: (prm: resultCollectType) => any
): Promise<any> => {
  if (!isFunction(fn)) return promiseNoop();
  const result = resultFactory(type);

  return promise((res, rej) => {
    result.success = function <T>(data: T) {
      data && (result.data.result = data);
      res!(result.data);
    };
    result.error = function <T>(data: T, ...resetParam: Array<any>) {
      result.data.result = data;
      result.data.type = -1;

      if (resetParam.length) {
        addParam(result.data, resetParam);
      }

      rej!(result.data);
    };
    fn(result);
  });
};

function addParam(returnObject: Object, resetParam: Array<any>) {
  if (!resetParam.length) return false;
  for (let index = 0; index < resetParam.length; index++) {
    const param = resetParam[index];
    if (!isObject(param)) continue;
    add(param);
  }

  function add(param: Object) {
    for (const key in param) {
      if (!hasOwn(returnObject, key)) {
        // @ts-ignore
        returnObject[key] = param[key];
      }
    }
  }
}
