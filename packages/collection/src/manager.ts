import {
  ChangeStructureType,
  InnerDatabase,
  Table,
  TableFieldMeta,
  TableFieldType,
  WhereField
} from '@dswda/types';
import { __internalDatabase, __internalDatabaseTable } from './common/config';
import { del, insert } from './operation';

class DataManager {
  db: IDBDatabase | null = null;
  transaction: IDBTransaction | null = null;
  dbs: Array<IDBDatabase> = [];

  setDB(db: IDBDatabase) {
    this.db = db;
    return db;
  }

  activeDB() {
    return this.db;
  }

  dbVersion() {
    // -1 没有active db
    return this.db?.version || -1;
  }

  pushDB(db: IDBDatabase) {
    return this.dbs.push(db);
  }

  putDB(): IDBDatabase | undefined {
    return this.dbs.pop();
  }

  switchDB(db?: IDBDatabase) {
    if (!db) {
      this.dbs.length && (this.db = this.putDB()!);
      return this.db;
    }
    this.pushDB(this.db!);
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

  delStore(dbName: string) {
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

type IDBDatabaseMeta = {
  name?: string;
  version?: number;
};

type IDBFactoryWithDatabases = IDBFactory & {
  databases?: () => Promise<IDBDatabaseMeta[]>;
};

async function databases(): Promise<Array<{ name: string; version: number }>> {
  if (!indexedDB) {
    return [];
  }

  const dbFactory = indexedDB as IDBFactoryWithDatabases;
  if (!dbFactory.databases) {
    return [];
  }

  const result = await dbFactory.databases();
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
    tables: __internalDatabaseTable
  };
  if (!tables) {
    return stru;
  }

  return stru;
}

export enum UpdateStructureAction {
  CREATE = 'create', // 直接赋值
  ALTER = 'alter', // 修改表结构
  UPDATE = 'update', // 更新数据
  INSERT = 'insert', // 插入数据
  DELETE = 'delete' // 删除数据
}

async function updateStructure<T = Array<Table>>(
  databaseName: string,
  tables: T,
  action: UpdateStructureAction
) {
  const dm = create();
  dm.switchDB(innerDB);
  switch (action) {
    case UpdateStructureAction.INSERT:
      await insertDataForInnerDatabase(
        databaseName,
        tables as unknown as Array<Table>
      );
      break;
    case UpdateStructureAction.DELETE:
      await deleteDataForInnerDatabase(
        databaseName,
        tables as unknown as string
      );
      break;
  }
  dm.switchDB();
}

async function deleteDataForInnerDatabase(databaseName: string, name: string) {
  const result = await del({
    from: 'databases',
    where: [
      {
        tableName: {
          attr: WhereField.EQUAL,
          value: name
        }
      }
    ]
  });
  return result;
}
async function insertDataForInnerDatabase(
  databaseName: string,
  tables: Array<Table>
) {
  const tableInfos = createInnerTable(databaseName, tables);
  const result = await insert({
    into: 'databases',
    values: tableInfos
  });
  return result;
}

function createInnerTable(databaseName: string, tables: Array<Table>) {
  const tms: Array<Record<string, any>> = [];
  for (let index = 0; index < tables.length; index++) {
    const tm: Record<string, any> = {
      databaseName
    };
    const tableStru = tables[index];
    const ft = getTableFieldType(tableStru.fields);
    tm.tableName = tableStru.name;
    tm.fields = ft || {};
    tms.push(tm);
  }
  return tms;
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
  updateStructure,
  createInnerTable,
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
