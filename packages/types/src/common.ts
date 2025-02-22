export enum TableFieldType {
  OBJECT = 'object',
  ARRAY = 'array',
  DATE = 'date',
  BLOB = 'blob',
  FILE = 'file',
  ARRAY_BUFFER = 'arraybuffer',
  TYPEDA_ARRAY = 'typedaarray',
  MAP = 'map',
  SET = 'set',
  NUMBER = 'number',
  STRING = 'string',
  BOOLEAN = 'boolean',
  UNDEFINED = 'undefined',
  SYMBOL = 'symbol',
  NULL = 'null',
  BIG_INT = 'bigint',
  ANY = 'any' // default
}

export type Listener = {
  set?: (value: any) => any;
  get?: (value: any) => any;
};

export type ResolveType = typeof Promise.resolve;
export type RejectType = typeof Promise.reject;

export type RSA = Record<string, any>;
export type RSS = Record<string, String>;
