export type InsertTypeMeta = {
  [key: string]: any;
};

export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};
