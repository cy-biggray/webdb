import { ResultType, ResultCode } from './enum';
import { isFunction, promise, promiseNoop } from '@webdb/shared';
import { noop } from './help';
import { resultDDLType, resultDMLType, resultDQLType } from './types/result';

export type resultCollectType = resultDDLType | resultDMLType | resultDQLType;

const resultDDL: resultDDLType = {
  data: {
    type: ResultCode.SUCCESS,
    result: undefined
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

const resultDQL: resultDQLType = {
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
  return result;
}

// @modifyeResult
export const resultCB = (
  type: ResultType,
  fn: (prm?: resultCollectType) => any
): Promise<any> => {
  if (!isFunction(fn)) return promiseNoop();
  const result = resultFactory(type);

  return promise((res, rej) => {
    result.success = function (data) {
      data && (result.data.result = data);
      res!(result.data);
    };
    result.error = function (data) {
      result.data.result = data;

      rej!(result.data);
    };
    fn(result);
  });
};
