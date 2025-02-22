import { Where, WhereMeta } from './where';

// join类型
export enum JoinType {
  JOIN = 'join',
  CROSS_JOIN = 'cross join',
  INNER_JOIN = 'inner join',
  LEFT_JOIN = 'left join',
  LEFT_OUT_JOIN = 'left out join',
  RIGHT_JOIN = 'right join',
  RIGHT_OUT_JOIN = 'right out join'
}

export type Join = {
  name: string;
  // as?: string;
  on?: Where;
  type: JoinType;
};

export type joinMeta = {
  name?: string;
  on?: Array<Record<string, WhereMeta>>;
  type?: JoinType;
};
