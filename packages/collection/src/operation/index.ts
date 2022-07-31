import { ResultType } from '../enum';
import { resultCB } from '../result';

export type InsertTypeMeta = {
  [key: string]: string;
};
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};
export const insert = (qry: InsertType) => {
  return resultCB(ResultType.DML, data => {
    console.log('lxh---data', data, qry);
  });
};
