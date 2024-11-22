import { ResultCode } from '../enum';

export type ResultDDLType = {
  data: {
    type: ResultCode;
    result: IDBDatabase | undefined;
  };
  success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => any;
  promise: Promise<any>;
};

export type ResultDMLType = {
  data: {
    type: ResultCode;
    result: boolean;
    promise: Promise<any>;
  };
  success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => any;
  promise: Promise<any>;
};

export type ResultDQLType = {
  data: {
    type: ResultCode;
    result: Array<any>;
  };
  success: <P>(options?: P) => any;
  error: <P>(options?: P, ...resetParam: Array<any>) => any;
  promise: Promise<any>;
};
