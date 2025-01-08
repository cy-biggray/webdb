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

export type Statistic = {
  min: string;
  max: string;
  count: string;
  sum: string;
  avg: string;
};

export interface queryOptions {
  // from: string | Array<string | Field>;
  from: string;
  as?: string;
  fields?: Array<Field | string>;
  join?: Array<Join>;
  where?: Where;
  having?: Having;
  groupBy?: GroupBy;
  order?: Order;
  limit?: Limit;
  statistic?: {
    min?: {
      as?: string;
      value: Array<string>;
    };
    max?: {
      as?: string;
      value: Array<string>;
    };
    count?: {
      as?: string;
      value: Array<string>;
    };
    sum?: {
      as?: string;
      value: Array<string>;
    };
    avg?: {
      as?: string;
      value: Array<string>;
    };
  };
}

export interface SelectOption extends queryOptions {
  from: string;
  _tables?: Array<Field>;
  tMap: Map<string, Field>;
}
