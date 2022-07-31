import { ResultType } from '../../enum';
import { resultCB } from '../../result';
// import {result}
export type InsertTypeMeta = {
  [key: string]: string;
};
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};
export const insert = (qry: InsertType) => {
  resultCB(ResultType.DML, data => {});
};
