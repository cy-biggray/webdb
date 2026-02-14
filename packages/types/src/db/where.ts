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
export type WhereUpleValue<T = unknown> = {
  attr: WhereField;
  value: T;
};
/** @public */
export type WhereUple<T = unknown> = Record<string, WhereUpleValue<T>>;

/** @public */
export type Where<T = unknown> = Array<WhereUple<T>>;

/** @public */
export type WhereMeta<T = unknown> = {
  attr: WhereField;
  value: T;
};
