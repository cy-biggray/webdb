// where field匹配操作符
/** @public */
export enum WhereField {
  GREATER_THAN = '>',
  GREATER_THAN_EQUAL_TO = '>=',
  LESS_THAN = '<',
  LESS_THAN_EQUAL_TO = '<=',
  EQUAL = '=',
  BETWEEN = 'between',
  //  特殊匹配符,idb cursor不支持;放到调度函数中单独处理
  NOT_EQUAL_TO = '!=',
  LIKE = 'like',
  IN = 'in'
}

// Operator 使用 WhereField 的值类型，确保类型兼容
/** @public */
export type Operator = `${WhereField}`;

/** @public */
export type WhereUpleValue = {
  attr: WhereField;
  value: any;
};
/** @public */
export type WhereUple = Record<string, WhereUpleValue>;

/** @public */
export type Where = Array<WhereUple>;

/** @public */
export type WhereMeta = {
  attr: WhereField;
  value: any;
};
