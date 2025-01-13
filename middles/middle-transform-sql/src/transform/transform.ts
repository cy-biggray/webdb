import { getLength, isArray, isObject, isString } from '@dswda/shared';
import { createDBSql, jointSql } from './help';
import { CREATE_TABLE } from './sql';
import {
  FieldMeta as FieldMetaValid,
  DeleteType,
  DataBase,
  WhereMeta,
  SetMeta,
  UpdateType,
  QueryOptions,
  InsertTypeMeta,
  InsertType,
  Table,
  TableFieldMeta
} from '@dswda/types';
import { TransformSQLOption } from '../index';

// web field type
export enum FieldType {
  'string' = 'STRING',
  'number' = 'NUMBER',
  'char' = 'CHAR',
  'varchar' = 'VARCHAR',
  'text' = 'TEXT',
  'int' = 'INT',
  'smallint' = 'SMALLINT',
  'bigint' = 'BIGINT',
  'float' = 'FLOAT',
  'double' = 'DOUBLE',
  'date' = 'DATE',
  'datetime' = 'DATETIME'
}

export type SQLResponse = {
  type: number;
  result?: Array<any>;
  message?: any;
};

export function transformSQL(data: TransformSQLOption): SQLResponse {
  if (!isObject(data) || !data.type) return { type: -1 };
  const { type, parm = {} } = data;
  // debugger;
  switch (type) {
    case 'initDB':
      return processTransformInitDb(parm);
    case 'select':
      return processTransformSelect(parm);

    case 'insert':
      return processTransformInsert(parm);
    case 'update':
      return processTransformUpdate(parm);
    case 'delete':
      return processTransformDelete(parm);
    default:
      return {
        type: -1,
        message:
          'sql转换失败,没有找到对应的type,请检查请求类型,目前支持的类型有:initDB,select,insert,update,delete'
      };
  }
}

function getFieldType(type: string) {
  if (!type) return FieldType.text;
  if (String(type).toLocaleLowerCase() === FieldType.string.toLocaleLowerCase())
    return FieldType.text;
  if (String(type).toLocaleLowerCase() === FieldType.number.toLocaleLowerCase())
    return FieldType.int;
  // todo... 没有做深层次校验。 eg: varchar(30)
  return type;
}

function addStr(str: any) {
  if (!str) return str;
  if (isString(str)) {
    return `'${str}'`;
  } else {
    return str;
  }
}

function joinField(field: TableFieldMeta): string {
  // debugger;
  let str = `${field.name} ${getFieldType(field.type as string)}`;

  if (field.auto || field.autoIncrement) {
    str += ' AUTO_INCREMENT ';
  }
  if (field.default) {
    str += `  DEFAULT ${addStr(field.default)}  `;
  }
  if (field.unique) {
    str += ' UNIQUE  ';
  }
  if (field.notNull) {
    str += ' NOT NULL  ';
  }
  return str.replace(/\s{2}/gi, ' ');
}

function createField(fields: Array<TableFieldMeta>) {
  if (!Array.isArray(fields) || !fields.length) return '';
  let fieldStr = '';
  for (let index = 0; index < fields.length; index++) {
    const field = fields[index];
    fieldStr += joinField(field) + ',';
  }
  return fieldStr.slice(0, -1);
}

function addPrimary(sql: string, primaryKey: string) {
  if (!sql) return sql;
  return sql.replace(
    /(?<sql>[\w\W]+)(?=(?:\)\s*)$)/g,
    function (sql: string, ...args: any) {
      const preSql = args[0];
      if (!preSql) return sql;
      return `${preSql},PRIMARY KEY(${primaryKey})`;
    }
  );
}

function processCreateTable(table: Table) {
  const tableName = table.name;
  // debugger;
  const fieldStr = createField(table.fields!);
  if (!fieldStr.trim()) return '';
  // 一定要过滤双引号，而不是单引号 具体查看 jointSql
  let tableSql = jointSql(CREATE_TABLE, tableName, fieldStr).replace(
    /["]/gi,
    ''
  );
  if (table.primaryKey) {
    tableSql = addPrimary(tableSql, table.primaryKey);
  }
  return tableSql;
}

function processCreateTables(tables: Array<Table>): Array<string> {
  if (!isArray(tables)) return [];
  const sqls: Array<string> = [];
  for (let index = 0; index < tables.length; index++) {
    const table = tables[index];
    const sql = processCreateTable(table);
    if (sql) {
      sqls.push(sql);
    }
  }
  return sqls;
}

function processTransformInitDb(parm: DataBase): SQLResponse {
  const { dname, tables, version = -1 } = parm;
  if (!dname || !Array.isArray(tables) || !tables.length) return { type: -1 };
  const dbSql = createDBSql(parm.dname);
  if (!dbSql) return { type: -1 };

  const tablesSql = processCreateTables(tables!);
  return { type: 0, result: [{ version }, dbSql, ...tablesSql] };
}

function createFieldBySelect(field: FieldMetaValid) {
  return field.alias ? `${field.value} as ${field.alias}` : field.value;
}

function processCreateFieldsSql(fields: Array<FieldMetaValid>): string {
  let sql = '';
  if (fields.findIndex(field => field.value === '*') > -1) {
    return '* ';
  }
  for (let index = 0; index < fields.length; index++) {
    const field = fields[index];
    sql += createFieldBySelect(field) + ',';
  }
  return sql.slice(0, -1);
}
function processCreateWhereSql(where: WhereMeta) {
  let sql = '';
  for (const key in where) {
    // @ts-ignore
    const meta = where[key];
    sql += ` and ${key}${meta.attr}${meta.value}`;
  }
  return sql.slice(4).trim();
}
function processCreateWheresSql(wheres: Array<WhereMeta>) {
  let sql = '';
  for (let index = 0; index < wheres.length; index++) {
    const whereMeta = wheres[index];
    sql += ` or ${processCreateWhereSql(whereMeta)}`;
  }
  return sql.slice(3).trim();
}

// v1.0 只支持单表
function processTransformSelect(parm: QueryOptions): SQLResponse {
  const { fields, from, where } = parm;
  let sql = 'select ';
  if (!isArray(fields) || !fields!.length) return { type: -1 };
  sql += processCreateFieldsSql(fields! as Array<FieldMetaValid>) + ' ';
  if (!from) return { type: -1 };
  sql += ' from ' + from + ' ';
  if (where && Array.isArray(where) && where.length) {
    sql += ' ' + processCreateWheresSql(where! as any);
  }
  return { type: 0, result: [sql.replace(/\s{2}/g, ' ')] };
}

function processCreateInsertValuesSql(values: Array<InsertTypeMeta>) {
  const fieldsObj = {};
  const dataList = [];
  for (let index = 0; index < values.length; index++) {
    const meta = values[index];
    let metaVaueStr = '';
    for (const key in meta) {
      // @ts-ignore
      fieldsObj[key] = key;
      metaVaueStr += `,${addStr(meta[key])}`;
    }
    dataList.push(metaVaueStr.slice(1));
  }
  let fieldStr = '';
  for (const key in fieldsObj) {
    fieldStr += key + ',';
  }
  let sql = `(${fieldStr.slice(0, -1)}) values`;
  for (let index = 0; index < dataList.length; index++) {
    const item = dataList[index];
    sql += `(${item}),`;
  }
  return sql.slice(0, -1);
}

// v1.0 只支持单表
function processTransformInsert(parm: InsertType): SQLResponse {
  const { into, values } = parm;
  if (!into || !values || !isArray(values) || !values.length)
    return { type: -1 };
  let sql = `insert into ${into} `;
  sql += processCreateInsertValuesSql(values);
  return { type: 0, result: [sql] };
}

function processCreateUpdateSetSql(set: SetMeta) {
  let sql = 'set ';
  for (const key in set) {
    const meta = set[key];
    sql += ` ${key} = ${addStr(meta)},`;
  }
  return sql.slice(0, -1);
}

// v1.0 只支持单表
function processTransformUpdate(parm: UpdateType): SQLResponse {
  const { from, set, where } = parm;
  if (!from || !isObject(set) || !getLength(set)) return { type: -1 };
  let sql = `update ${from} `;
  sql += processCreateUpdateSetSql(set);

  if (where) {
    // @ts-ignore
    sql += ' where ' + processCreateWheresSql(where as Array<WhereMeta>);
  }
  return { type: 0, result: [sql.replace(/\s{2}/g, ' ')] };
}

// v1.0 只支持单表
function processTransformDelete(parm: DeleteType): SQLResponse {
  const { from, where } = parm;
  if (!from) return { type: -1 };
  let sql = `delete from ${from} `;
  if (where) {
    // @ts-ignore
    sql += ' where ' + processCreateWheresSql(where as Array<WhereMeta>);
  }
  return { type: 0, result: [sql.replace(/\s{2}/g, ' ')] };
}
