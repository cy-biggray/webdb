import { Field } from './field';
import { Join } from './join';
import { Where } from './where';

// Having 当前沿用字符串表达，和 groupBy 一样由上层直接透传。
/** @public */
export type Having = string;
/** @public */
export type GroupBy = string; // table1 | table1,table2...table<n>

/** @public */
export enum OrderType {
  DESC = 'desc',
  ASC = 'asc'
}

/** @public */
export type Order = {
  field: string;
  sequence: OrderType;
};

/** @public */
export type Limit = string; // '6' | '6,7'

/** @public */
export type From = Field;

/** @public */
export type Statistic = {
  min: string;
  max: string;
  count: string;
  sum: string;
  avg: string;
};

/** @public */
export interface QueryOptions {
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

/** @public */
export interface SelectOption extends QueryOptions {
  from: string;
  _tables?: Array<Field>;
  tMap: Map<string, Field>;
}
