import { CoreData, CoreDataTables, CoreDataTablesStore, Engine } from './types';

export default interface DatabaseFactoryInterface {
  storeNameMap: Map<string, CoreDataTablesStore>;
  databaseName: string; // active database name
  value: CoreData | null;
  engine: Engine;
  has: () => boolean;
  initData(name: string, value: CoreData | null, resetLoad: boolean): void;
  setData(value: CoreDataTables): void;
  setVersion(version: number): void;
  setValue(value: CoreData): void;
  loadDatabaseSource(): void;
  tables(): CoreDataTables | null;
  version(): Number;
  name(): string;
  objectStoreNames(): Array<string>;
  //  游标遍历table数据
  cursor(
    tableName: string,
    cb: (value: Record<string, unknown>) => Promise<boolean>
  ): Promise<unknown>;
}
