import { ResultType, ResultCode } from './enum';
import { db } from '.';
import { promise } from '@webdb/shared';
import { noop } from './help';

export type resultDDLType = {
  data: {
    type: ResultCode;
    result: IDBDatabase | undefined;
  };
  success: (prm?: any) => any;
  error: (prm?: any) => any;
  promise: Promise<any>;
};
export type resultDMLType = {
  data: {
    type: ResultCode;
    result: boolean;
    promise: Promise<any>;
  };
  success: (prm?: any) => any;
  error: (prm?: any) => any;
  promise: Promise<any>;
};
export type resultDQLType = {
  data: {
    type: ResultCode;
    result: Array<any>;
  };
  success: (prm?: any) => any;
  error: (prm?: any) => any;
  promise: Promise<any>;
};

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
  // return promise((res, rej) => {
  //   fn();
  //   result.success = function () {
  //     res!(result.data);
  //   };
  //   result.error = function () {
  //     rej!(result.data);
  //   };
  // });
  result.promise = promise((res, rej) => {
    result.success = function () {
      res!(result.data);
    };
    result.error = function () {
      rej!(result.data);
    };
  });
  return result;
}
