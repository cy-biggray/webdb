export class MergeTableOptions {
  tables = new Map<string, Record<string, string>>();
  tableName = new Map<string, boolean>();

  add(name: string, table: Array<Record<string, unknown>>) {
    if (!name || !Array.isArray(table) || !table.length) return;
    const tableMeta = table[0];
    const keys: Record<string, string> = {};
    for (const key in tableMeta) {
      keys[key] = key;
    }
    this.tables.set(name, keys);
    this.tableName.set(name, true);
  }

  modifyTableField(tableName: string, key: string, newKey: string) {
    if (!this.tables.has(tableName)) return false;
    const keys = this.tables.get(tableName)!;
    keys![key] = newKey;
    this.tables.set(tableName, keys!);
  }

  delete(name: string) {
    if (!this.tables.has(name)) return false;
    this.tables.delete(name);
  }

  clean() {
    this.tables = new Map<string, Record<string, string>>();
  }

  getKeysByName(name: string) {
    if (!this.tables.has(name)) return false;
    return this.tables.get(name);
  }

  getTrueField(tableName: string, field: string): string {
    const tableKey = this.getKeysByName(tableName);
    if (!tableKey) return '';
    return tableKey[field];
  }
}
