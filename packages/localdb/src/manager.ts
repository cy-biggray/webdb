import {
  ChangeStructureType,
  InnerDatabase,
  Table,
  TableFieldMeta,
  TableFieldType,
  WhereField
} from '@dswda/types';
import { __internalDatabase, __internalDatabaseTable } from './common/config';
import Core from './core';
import DatabaseFactory from './core/DatabaseFactory';
import { del } from './operation';

let innerDB: DatabaseFactory;

export function setInnerDB(db: DatabaseFactory) {
  innerDB = db;
}

function isInnerType(type: ChangeStructureType | undefined) {
  if (!type) return false;
  return type === ChangeStructureType.INNER;
}

class DBManager {
  db: DatabaseFactory | null = null;
  dbs: Array<DatabaseFactory> = [];
  core: Core | null = null;

  setDB(db: DatabaseFactory) {
    this.db = db;
    this.core && this.core.setDB(db);
    return db;
  }

  unitCore(core: Core) {
    this.core = core;
  }

  activeDB() {
    return this.db;
  }

  pushDB(db: DatabaseFactory) {
    return this.dbs.push(db);
  }

  putDB(): DatabaseFactory | undefined {
    return this.dbs.pop();
  }

  switchDB(db?: DatabaseFactory) {
    if (!db) {
      this.dbs.length && (this.db = this.putDB()!);
      this.core && this.core.setDB(this.db!);
      return this.db;
    }
    this.pushDB(this.db!);
    this.db = db;
    this.core && this.core.setDB(db);
    return db;
  }

  hasDB() {
    return !!this.db;
  }
}

let active: DBManager | null = null;
function create() {
  if (!active) {
    active = new DBManager();
  }
  return active;
}
export default create();

export { DBManager };

function hasInnerDataBase(list: Array<string> | undefined) {
  if (!list || !list.length) return false;
  return list.indexOf(__internalDatabase) > -1;
}

async function innerDatabase(
  core: Core,
  tables: Array<Table> | undefined
): Promise<InnerDatabase | undefined> {
  const databases = await core.databases();
  if (hasInnerDataBase(databases)) {
    return undefined;
  }
  const innerDatbaseStru = createInnerDataBase(tables);
  return innerDatbaseStru;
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

function createInnerTable(databaseName: string, tables: Array<Table>) {
  const tms: Array<{
    databaseName: string;
    tableName?: string;
    fields?: Record<string, TableFieldType>;
  }> = [];
  for (let index = 0; index < tables.length; index++) {
    const tm: {
      databaseName: string;
      tableName?: string;
      fields?: Record<string, TableFieldType>;
    } = {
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

export enum UpdateStructureAction {
  CREATE = 'create', // 直接赋值
  ALTER = 'alter', // 修改表结构
  UPDATE = 'update', // 更新数据
  INSERT = 'insert', // 插入数据
  DELETE = 'delete' // 删除数据
}

async function updateStructure<T = Array<Table>>(
  core: Core,
  databaseName: string,
  tables: T,
  action: UpdateStructureAction
) {
  const dm = create();
  if (!innerDB) {
    throw new Error('Internal database has not been initialized');
  }
  const activeDb = core.db;
  innerDB.loadDatabaseSource();
  core.setDB(innerDB);
  dm.setDB(innerDB);
  try {
    switch (action) {
      case UpdateStructureAction.INSERT:
        await insertDataForInnerDatabase(
          core,
          databaseName,
          tables as unknown as Array<Table>
        );
        break;
      case UpdateStructureAction.DELETE:
        await deleteDataForInnerDatabase(
          core,
          databaseName,
          tables as unknown as string
        );
        break;
    }
  } finally {
    core.setDB(activeDb);
    dm.setDB(activeDb);
  }
}

async function insertDataForInnerDatabase(
  core: Core,
  databaseName: string,
  tables: Array<Table>
) {
  const tableInfos = createInnerTable(databaseName, tables);
  const result = await core.insert('databases', tableInfos);
  return result;
}

async function deleteDataForInnerDatabase(
  core: Core,
  databaseName: string,
  name: string
) {
  const result = await del(core, {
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

export {
  updateStructure,
  createInnerTable,
  innerDB,
  isInnerType,
  createInnerDataBase,
  hasInnerDataBase,
  innerDatabase,
  getTableFieldType
};
