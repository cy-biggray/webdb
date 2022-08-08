export enum OrderType {
  DESC = 0,
  ASC = 1
}

// where field匹配操作符
export enum WHERE_FIELD_OPRATION {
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

// where字段值是字符串时，产生的操作符  eg: where:{name:'> 1'}
export enum FieldStringOperation {
  '!=' = 'NOT_EQUAL_TO',
  'NOT_EQUAL_TO' = 'NOT_EQUAL_TO',
  'IN' = 'IN',
  'LIKE' = 'LIKE',
  'BETWEEN' = 'BETWEEN',
  '=' = 'EQUAL',
  'EQUAL' = 'EQUAL',
  '<=' = 'LESS_THAN_EQUAL_TO',
  'LESS_THAN_EQUAL_TO' = 'LESS_THAN_EQUAL_TO',
  '<' = 'LESS_THAN',
  'LESS_THAN' = 'LESS_THAN',
  '>=' = 'GREATER_THAN_EQUAL_TO',
  'GREATER_THAN_EQUAL_TO' = 'GREATER_THAN_EQUAL_TO',
  '>' = 'GREATER_THAN',
  'GREATER_THAN' = 'GREATER_THAN'
}
