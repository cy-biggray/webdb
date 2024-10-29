import { ResultCode } from '../enum';

export type ResultDDLType = {
  data: {
    type: ResultCode;
    result: IDBDatabase | undefined;
  };
  success: (prm?: any) => any;
  error: (prm?: any) => any;
  promise: Promise<any>;
};

export type ResultDMLType = {
  data: {
    type: ResultCode;
    result: boolean;
    promise: Promise<any>;
  };
  success: (prm?: any) => any;
  error: (prm?: any) => any;
  promise: Promise<any>;
};

export type ResultDQLType = {
  data: {
    type: ResultCode;
    result: Array<any>;
  };
  success: (prm?: any) => any;
  error: (prm?: any) => any;
  promise: Promise<any>;
};
