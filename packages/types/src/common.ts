/** @public */
export enum TableFieldType {
  OBJECT = 'object',
  ARRAY = 'array',
  DATE = 'date',
  BLOB = 'blob',
  FILE = 'file',
  ARRAY_BUFFER = 'arraybuffer',
  TYPED_ARRAY = 'typedarray',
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

/** @public */
export type Listener = {
  set?: (value: any) => any;
  get?: (value: any) => any;
};

/** @public */
export type ResolveType = unknown;
/** @public */
export type RejectType = unknown;

/** @public */
export type RSA = Record<string, any>;
/** @public */
export type RSS = Record<string, String>;
