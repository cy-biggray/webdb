import { VALID_RETURN_TYPE } from './enum';
export type WhereQryValueObj = {
  attr: string;
  value: unknown;
  type?: 'and' | 'or'; // 预留字段
  in?: Array<any> | object; // 预留字段   eg: where a = 1 and b in (select * from table)
};

export type WhereMeta = {
  attr: unknown;
  value: any;
};

export type WhereQryObj = {
  [key: string]: WhereQryObj | string | WhereQryValueObj;
  // and?: WhereQryAnd;
  // or?: WhereQryAnd;
  // in?: WhereQryIn;
};
export type WhereQryArray = Array<WhereQryObj>;
export type WhereQry = WhereQryObj | WhereQryArray | string;
export interface BaseQry {
  order?: 'asc' | 'desc';
  groupBy?: string | Array<string>;
  limit?: number | Array<number>;
  having?: object;
  where?: WhereQry;
}
export type FieldMeta = {
  alias?: string;
  value?: string;
};

export type validType = {
  type?: VALID_RETURN_TYPE;
  data?: any;
};
export type SetMeta = {
  [key: string]: any;
};
export type InsertTypeMeta = {
  [key: string]: string;
};

export interface SelectType extends BaseQry {
  fields?: string | Array<FieldMeta> | Array<string>;
  from?: string;
}

export interface UpdateType extends BaseQry {
  from: string;
  set: SetMeta;
  where?: WhereQry;
}
export interface DeleteType extends BaseQry {
  from?: string;
  where?: WhereQry;
}
export interface InsertType extends BaseQry {
  into?: string;
  values?: Array<InsertTypeMeta>;
}

export type WhereQryAnd = {
  [key: string]: string | WhereQryValueObj;
};
