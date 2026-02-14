import { hasOwn } from '@dswda/shared';

export interface TableInfo {
  name: string;
  fields: Array<string>;
}

type TempTableRecord = Record<string, unknown>;
type TempTableOptions = {
  _tables?: Array<unknown>;
};
type FieldNameModifier = (field: string) => string;

// 临时表数据 | 入参 | 查询结果

class TempTable {
  intermediateTableName = '';
  intermediateFields: Array<string> = [];
  intermediateTables: Array<string> = [];
  result: Array<TempTableRecord> = [];
  options: TempTableOptions | undefined;

  intermediateTableMap = new Map<string, Record<string, string>>();

  setResult(result: Array<TempTableRecord>) {
    this.result = result;
    return this;
  }

  getResult() {
    return this.result;
  }

  setOptions<T>(options: T) {
    this.options = options as TempTableOptions;
    return this;
  }

  getOptions<T = TempTableOptions>() {
    return this.options as T | undefined;
  }

  tableSize(): number {
    if (!this.options) return 0;
    return this.options?._tables!.length;
  }

  add(table: TableInfo) {
    if (!table) return this;
    const { name, fields = [] } = table;
    if (this.hasTable(name)) return this;
    if (!this.intermediateTableName) {
      this.intermediateTableName = name;
    } else {
      this.intermediateTableName += ',' + name;
    }
    this.intermediateTables.push(name);
    if (!fields.length) return this;
    const intermediateTableFields: Record<string, string> = {};
    for (let index = 0; index < fields.length; index++) {
      const field = fields[index];
      if (hasOwn(intermediateTableFields, field)) {
        this.intermediateFields.push(name + '.' + field);
        intermediateTableFields[field] = name + '.' + field;
        continue;
      }
      intermediateTableFields[field] = field;
      this.intermediateFields.push(field);
    }
    this.intermediateTableMap.set(name, intermediateTableFields);
    return this;
  }

  getField(tableName: string) {
    return this.intermediateTableMap.get(tableName);
  }

  tableList() {
    return this.intermediateTables;
  }

  size() {
    return this.intermediateTables.length;
  }

  hasTable(tableName: string) {
    return this.intermediateTableMap.has(tableName);
  }

  fields(): Array<string> {
    return this.intermediateFields;
  }

  generateEmptyObjectsBaseedOnFields(
    modifyFieldFn: FieldNameModifier = (field: string) => field
  ): TempTableRecord {
    if (!this.fields()) return {};
    const emptyObject: TempTableRecord = {};
    this.fields().forEach(field => {
      emptyObject[modifyFieldFn(field)] = undefined;
    });
    return emptyObject;
  }

  hasField(fieldName: string) {
    return this.intermediateFields.indexOf(fieldName) > -1;
  }
}
export default TempTable;
