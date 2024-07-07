import { ResultCode } from '../enum';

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
