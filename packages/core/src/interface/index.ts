export * from './ddl';
export * from './dcl';
export * from './dml';
export * from './dql';

export interface db {
  name: string;
  useSize(): any;
  unuseSize(): any;
}
