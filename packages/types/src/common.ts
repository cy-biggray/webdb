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
export type ListenerCallback<TValue = unknown> = (value: TValue) => void;

/** @public */
export type Listener = {
  set?: ListenerCallback;
  get?: ListenerCallback;
};

/** @public */
export type ResolveType = unknown;
/** @public */
export type RejectType = unknown;

/** @public */
export type RSA = Record<string, unknown>;
/** @public */
export type RSS = Record<string, string>;
