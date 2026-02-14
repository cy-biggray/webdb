import {
  ResultType,
  ResultCode,
  ResultDDL,
  ResultDQL,
  ResultCollect,
  ResultData,
  ResultDML,
  ResultInsert
} from '@dswda/types';
import { clone, hasOwn, isFunction, isObject } from './utils';
import { promise, promiseNoop } from './promise';
import { noop } from './noop';

type ResultContainer<R = unknown> = {
  data: ResultData<R>;
  error: (options?: unknown, ...resetParam: Array<unknown>) => void;
  promise: Promise<ResultData<R>> | Promise<unknown>;
};

const resultDDL: ResultDDL = {
  data: {
    type: ResultCode.SUCCESS,
    result: undefined
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

const resultDQL: ResultDQL = {
  data: {
    type: ResultCode.SUCCESS,
    result: []
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

const resultDML: ResultInsert = {
  data: {
    type: ResultCode.SUCCESS,
    result: true
  },
  success: noop,
  error: noop,
  promise: promise(noop)
};

const resultMap = {
  [ResultType.DDL]: resultDDL,
  [ResultType.DQL]: resultDQL,
  [ResultType.DML]: resultDML
} as const satisfies Record<ResultType, ResultCollect>;

export function resultFactory(type: ResultType.DDL): ResultDDL;
export function resultFactory(type: ResultType.DQL): ResultDQL;
export function resultFactory(type: ResultType.DML): ResultInsert;
export function resultFactory(type: ResultType): ResultCollect;
export function resultFactory(type: ResultType): ResultCollect {
  return clone(resultMap[type]);
}

// @modifyeResult
export const resultCB = <T extends ResultContainer = ResultDDL>(
  type: ResultType,
  fn: (prm: T) => void
): Promise<T['data']> => {
  if (!isFunction(fn)) return promiseNoop<T['data']>();
  const result = resultFactory(type) as unknown as T;
  const successResult = result as T & {
    success: (data?: T['data']['result']) => void;
  };

  return promise<T['data']>((res, rej) => {
    successResult.success = function (data: T['data']['result']) {
      // data && (result.data.result = data);
      if (data) {
        // 没有数据时，可能直接赋值了。 tip: callBackOptions.data.result = 111;
        // 当右数据时，再覆盖老数据。
        result.data.result = data;
      }
      res(result.data);
    };
    result.error = function (data: unknown, ...reset: Array<unknown>) {
      result.data.result = data;
      result.data.type = -1;

      if (reset.length) {
        addExtraParam(result.data, reset);
      }

      rej(result.data);
    };
    fn(result);
  });
};

function addExtraParam(returnData: ResultData, reset: Array<unknown>) {
  if (!reset.length) return false;
  for (let index = 0; index < reset.length; index++) {
    const p = reset[index];
    if (!isObject(p)) continue;
    add(p as Record<string, unknown>);
  }

  function add(p: Record<string, unknown>) {
    for (const key in p) {
      if (!hasOwn(returnData, key)) {
        returnData[key] = p[key];
      }
    }
  }
}
