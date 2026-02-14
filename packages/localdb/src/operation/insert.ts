import { resultCB } from '@dswda/shared';
import { InsertType, ResultInsert, ResultType } from '@dswda/types';
import Core from '../core';

export const insert = (core: Core, insertOption: InsertType) => {
  return resultCB<ResultInsert>(ResultType.DML, async callBackOptions => {
    try {
      const result = await core.insert(insertOption.into, insertOption.values!);
      callBackOptions.success(result);
    } catch (error) {
      callBackOptions.error(error);
    }
  });
};
