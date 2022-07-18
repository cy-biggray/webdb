export * from './ddl';
export * from './dcl';
export * from './dml';
export * from './dql';

export abstract class db {
  abstract name: string;
  abstract useSize(): any;
  abstract unuseSize(): any;
  abstract isExistDb(): any;
  abstract dbList(): any;
}
