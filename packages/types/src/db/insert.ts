/** @public */
export type InsertTypeMeta = Record<string, unknown>;

/** @public */
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};
