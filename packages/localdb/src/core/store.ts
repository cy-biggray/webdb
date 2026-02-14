import { Table, TableFieldMeta } from '@dswda/types';
import { error, hasOwn } from '@dswda/shared';
import DatabaseFactoryInterface from './DatabaseFactoryInterface';

export function createStore(
  this: DatabaseFactoryInterface,
  tables: Array<Table>
) {
  if (!this.has()) {
    error('The database does not exist or has been deleted');
    return false;
  }

  if (!this.value) {
    this.value = { tables: {}, version: 1 };
  }
  let { tables: storeTables } = this.value || {};
  if (!storeTables) {
    storeTables = {};
  }

  for (let index = 0; index < tables.length; index++) {
    const table = tables[index];
    const { name, fields, auto = false, primaryKey } = table;
    if (hasOwn(storeTables, name)) {
      // 存在不处理
      continue;
    }
    storeTables[name] = {
      fields: createFields(fields || []),
      data: {},
      init: 0,
      autoIncrement: auto,
      primaryKey
    };
  }
  this.setData(storeTables);
  this.loadDatabaseSource();
}

function createFields(fields: Array<TableFieldMeta>): Record<string, string> {
  if (!fields.length) {
    return {};
  }
  const fieldList: Record<string, string> = {};
  for (let index = 0; index < fields.length; index++) {
    const { name } = fields[index] || {};
    if (!name) continue;
    fieldList[name] = JSON.stringify(name);
  }
  return fieldList;
}
