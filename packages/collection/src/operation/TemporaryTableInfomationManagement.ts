import { SelectOption } from './select';

export interface TableInfo {
  name: string;
  fields: Array<string>;
}

// 临时表数据 | 入参 | 查询结果

class TemporaryTableInfomationManagement {
  intermediateTableName = '';
  intermediateFields: Array<string> = [];
  intermediateTables: Array<string> = [];
  result: Array<object> = [];
  options: SelectOption | undefined;

  intermediateTableMap = new Map<string, object>();

  setResult(result: Array<object>) {
    this.result = result;
    return this;
  }

  getResult() {
    return this.result;
  }

  setOptions(options: SelectOption) {
    this.options = options;
    return this;
  }

  getOptions() {
    return this.options;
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
    const intermediateTableFields: object = {};
    for (let index = 0; index < fields.length; index++) {
      const field = fields[index];
      if (
        Object.prototype.hasOwnProperty.call(intermediateTableFields, field)
      ) {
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
    modifyFieldFn: Function = (field: string) => field
  ) {
    if (!this.fields()) return {};
    const emptyObject = {};
    this.fields().forEach(field => {
      emptyObject[modifyFieldFn(field)] = undefined;
    });
    return emptyObject;
  }

  hasField(fieldName: string) {
    return this.intermediateFields.indexOf(fieldName) > -1;
  }
}
export default TemporaryTableInfomationManagement;
