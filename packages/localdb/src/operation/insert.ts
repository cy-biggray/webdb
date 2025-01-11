import { resultCB } from '@dswda/shared';
import { InsertType, ResultDML, ResultType } from '@dswda/types';
import Core from '../core';

export const insert = (core: Core, insertOption: InsertType) => {
  return resultCB<ResultDML>(ResultType.DML, callBackOptions => {
    try {
      const result = core.insert(insertOption.into, insertOption.values!);
      callBackOptions.success(result);
    } catch (error) {
      callBackOptions.error(error);
    }
  });
};
