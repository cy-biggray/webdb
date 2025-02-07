// where field匹配操作符
export enum WhereField {
  GREATER_THAN = '>',
  GREATER_THAN_EQUAL_TO = '>=',
  LESS_THAN = '<',
  LESS_THAN_EQUAL_TO = '<=',
  EQUAL = '=',
  BETWEEN = 'between',
  //  特殊匹配符,idb curson不支持;放到调度函数中单独处理
  NOT_EQUAL_TO = '!=',
  LIKE = 'like',
  IN = 'in'
}

export type Operator =
  | '>'
  | '>='
  | '<'
  | '<='
  | '='
  | 'between'
  | '!='
  | 'like'
  | 'in';

export type WhereUpleValue = {
  attr: Operator;
  value: any;
};
export type WhereUple = Record<string, WhereUpleValue>;

export type Where = Array<WhereUple>;

export type WhereMeta = {
  attr: WhereField;
  value: any;
};
