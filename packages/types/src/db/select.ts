import { Field } from './field';
import { Join } from './join';
import { Where } from './where';

export type Having = {
  // todo...
};
export type GroupBy = string; // table1 | table1,table2...table<n>

export enum OrderType {
  DESC = 'desc',
  ASC = 'asc'
}

export type Order = {
  field: string;
  sequence: OrderType;
};

export type Limit = string; // '6' | '6,7'

export type From = Field;

export interface queryOptions {
  from: string | Array<string | Field>;
  // from: Array<From>;
  fields?: Array<Field | string>;
  join?: Array<Join>;
  where?: Where;
  having?: Having;
  groupBy?: GroupBy;
  order?: Order;
  limit?: Limit;
}

export interface SelectOption extends queryOptions {
  from: string;
  _tables?: Array<Field>;
  tMap: Map<string, Field>;
}
