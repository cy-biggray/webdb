/** @public */
export type InsertTypeMeta = {
  [key: string]: any;
};

/** @public */
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};
