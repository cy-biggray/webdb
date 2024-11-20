import {
  ChangeStructureType,
  InnerDatabase,
  InnerTable,
  Table,
  TableFieldMeta,
  TableFieldType
} from '@dswda/types';
import { __internalDatabase } from './common/config';

class DataManager {
  db: IDBDatabase | null = null;
  transaction: IDBTransaction | null = null;

  setDB(db: IDBDatabase) {
    this.db = db;
    return db;
  }

  setTransaction(transaction: IDBTransaction) {
    this.transaction = transaction;
  }

  hasDB() {
    return !!this.db;
  }

  closeDB() {
    if (!this.db) {
      return false;
    }
    return this.db.close();
  }

  delDB(dbName: string) {
    if (!this.db) {
      return false;
    }
    return this.db.deleteObjectStore(dbName);
  }

  dbName() {
    if (!this.db) {
      return '';
    }
    return this.db.name;
  }
}

let active: DataManager | null = null;
function create() {
  if (!active) {
    active = new DataManager();
  }
  return active;
}
export default create();

export { DataManager };

let innerDB: IDBDatabase;

function setInnerDB(db: IDBDatabase) {
  innerDB = db;
}

async function databases(): Promise<Array<{ name: string; version: number }>> {
  if (!indexedDB) {
    return [];
  }

  // eslint-disable-next-line no-undef
  const result: Array<IDBDatabaseInfo> = await indexedDB.databases();
  return result.map(info => {
    return {
      name: info.name!,
      version: info.version!
    };
  });
}

async function databaseNames(): Promise<Array<string>> {
  const dbs = await databases();
  if (!dbs.length) return [];
  return dbs.map(db => db.name);
}

function hasInnerDataBase(list: Array<string> | undefined) {
  if (!list || !list.length) return false;
  return list.indexOf(__internalDatabase) > -1;
}

function getTableFieldType(fields: Array<TableFieldMeta> | null | undefined) {
  const ft: Record<string, TableFieldType> = {};
  if (!fields || !fields.length) return null;
  for (let index = 0; index < fields.length; index++) {
    const field = fields[index];
    if (!field) continue;
    const { name, type } = field;
    ft[name] = type!;
  }
  return ft;
}

function createInnerDataBase(
  tables: Array<Table> | null | undefined
): InnerDatabase {
  const stru: InnerDatabase = {
    dname: __internalDatabase,
    version: 1,
    tables: []
  };
  if (!tables) {
    return stru;
  }
  const tlist: Array<InnerTable> = [];
  for (let index = 0; index < tables.length; index++) {
    const tableStru = tables[index];
    const ft = getTableFieldType(tableStru.fields);
    const tableInfo = {
      name: tableStru.name,
      fieldType: ft || {}
    };
    tlist.push(tableInfo);
  }
  stru.tables = tlist;
  return stru;
}

async function innerDatabase(
  tables: Array<Table> | undefined
): Promise<InnerDatabase | undefined> {
  const databases = await databaseNames();
  if (hasInnerDataBase(databases)) {
    return undefined;
  }
  const innerDatabaseStru = createInnerDataBase(tables);
  return innerDatabaseStru;
}

function isInnerType(type: ChangeStructureType | undefined) {
  if (!type) return false;
  return type === ChangeStructureType.INNER;
}

export {
  setInnerDB,
  innerDB,
  isInnerType,
  createInnerDataBase,
  databases,
  databaseNames,
  hasInnerDataBase,
  innerDatabase,
  getTableFieldType
};
