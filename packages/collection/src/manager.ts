import {
  ChangeStructureType,
  IDBTransactionMode,
  InnerDatabase,
  Table,
  TableFieldMeta,
  TableFieldType
} from '@dswda/types';
import { __internalDatabase, __internalDatabaseTable } from './common/config';
import DataManager, {
  DataManager as DataManagerConstructor
} from './dataManager';
import { addStoreList } from './definition/collect';
import { openStore } from './definition/store';

export default DataManager;

export { DataManagerConstructor as DataManager };

let innerDB: IDBDatabase | null = null;

function setInnerDB(db: IDBDatabase) {
  innerDB = db;
  return db;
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
  try {
    // `indexedDB.databases()` 在部分浏览器/无头环境下可能长时间不返回，
    // 结构库探测失败时退回空列表，避免阻塞真实建库流程。
    const result = await Promise.race([
      dbFactory.databases(),
      new Promise<IDBDatabaseMeta[]>(resolve => {
        setTimeout(() => resolve([]), 1000);
      })
    ]);
    return result.map(info => {
      return {
        name: info.name!,
        version: info.version!
      };
    });
  } catch (error) {
    return [];
  }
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
  if (!innerDB) {
    throw new Error('inner database is not ready');
  }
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
}

async function deleteDataForInnerDatabase(databaseName: string, name: string) {
  const store = await openStore(
    'databases',
    IDBTransactionMode.READWRITE,
    innerDB
  );
  return new Promise<number>((resolve, reject) => {
    let deletedCount = 0;
    const request = store.openCursor();
    request.onerror = function (event) {
      reject(event);
    };
    request.onsuccess = function (event) {
      const cursor = (event.target as IDBRequest<IDBCursorWithValue | null>)
        .result;
      if (!cursor) {
        resolve(deletedCount);
        return;
      }
      const value = cursor.value as {
        databaseName?: string;
        databases?: string;
        tableName?: string;
      };
      const currentDatabaseName = value.databaseName || value.databases;
      if (currentDatabaseName === databaseName && value.tableName === name) {
        const deleteRequest = cursor.delete();
        deleteRequest.onsuccess = function () {
          deletedCount += 1;
          cursor.continue();
        };
        deleteRequest.onerror = reject;
        return;
      }
      cursor.continue();
    };
  });
}
async function insertDataForInnerDatabase(
  databaseName: string,
  tables: Array<Table>
) {
  const tableInfos = createInnerTable(databaseName, tables);
  const store = await openStore(
    'databases',
    IDBTransactionMode.READWRITE,
    innerDB
  );
  return addStoreList(store, tableInfos);
}

function createInnerTable(databaseName: string, tables: Array<Table>) {
  const tms: Array<Record<string, unknown>> = [];
  for (let index = 0; index < tables.length; index++) {
    const tm: Record<string, unknown> = {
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
