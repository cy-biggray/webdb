import { dcl, ddl, dml, dql } from '../abstructor';

export * from './ddl';
export * from './dcl';
export * from './dml';
export * from './dql';
export interface db {
  name: string;
  useSize(): any;
  residueSize(): any;
}
export interface finalDb extends ddl, dcl, dml, dql {
  name: string;
  useSize(): any;
  residueSize(): any;
}
