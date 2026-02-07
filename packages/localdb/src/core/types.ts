import type DatabaseFactory from './DatabaseFactory';

export enum Engine {
  LOCAL = 'localStorage',
  SESSION = 'sessionStorage'
}

export interface CoreDataTablesStore {
  init: number;
  primaryKey?: string;
  fields: Record<string, any>;
  autoIncrement: boolean;
  data: Record<string | number, Record<string, any>>;
}

export type CoreDataTables = Record<string, CoreDataTablesStore>;

export type CoreData = {
  version: number;
  tables: CoreDataTables | null;
};

export type CoreTarget = {
  databaseName: string;
  db: DatabaseFactory;
};

export type CoreError = {
  target: any;
};

export type CoreSuccess = {
  target: CoreTarget;
  result: any;
};

export type CoreUpGradeNeeded = {
  oldVersion?: number | null;
  newVersion?: number;
  target: CoreTarget;
  result: any;
};

export type CoreOpen<T> = {
  onerror?: (this: T, ev: CoreError) => any | null;
  onsuccess?: (this: T, ev: CoreSuccess) => any | null;
  onupgradeneeded?: (this: T, ev: CoreUpGradeNeeded) => any | null;
  databaseName?: string;
  version?: number;
};

export type UseSize = {
  unit: string;
  value: number;
};
