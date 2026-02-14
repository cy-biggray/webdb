import type DatabaseFactory from './DatabaseFactory';

export enum Engine {
  LOCAL = 'localStorage',
  SESSION = 'sessionStorage'
}

export type CoreRecord = Record<string, unknown>;

export interface CoreDataTablesStore {
  init: number;
  primaryKey?: string;
  fields: Record<string, unknown>;
  autoIncrement: boolean;
  data: Record<string | number, CoreRecord>;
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
  target: unknown;
};

export type CoreSuccess = {
  target: CoreTarget;
  result: CoreData | null | undefined;
};

export type CoreUpGradeNeeded = {
  oldVersion?: number | null;
  newVersion?: number;
  target: CoreTarget;
  result: CoreData | null | undefined;
};

export type CoreOpen<T> = {
  onerror?: (this: T, ev: CoreError) => unknown | null;
  onsuccess?: (this: T, ev: CoreSuccess) => unknown | null;
  onupgradeneeded?: (this: T, ev: CoreUpGradeNeeded) => unknown | null;
  databaseName?: string;
  version?: number;
};

export type UseSize = {
  unit: string;
  value: number;
};
