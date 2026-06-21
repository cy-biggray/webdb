# 库表操作 (Database & DDL)

本节介绍如何创建、初始化数据库，以及如何进行表的结构变更（DDL 操作）。

所有的操作都通过 `appStart` 之后返回的 `db` 实例调用。

---

## `initDB(options)`

一次性完成数据库的连接、建库和建表。这是最常用的初始化方法。

### 参数 (DataBase 结构)

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `dname` | `string` | 是 | 数据库的名称。 |
| `version` | `number` | 否 | 数据库版本号，默认 1。在 IndexedDB 中，每次修改表结构必须递增此版本号。 |
| `tables` | `Table[]` | 是 | 要初始化的表结构定义数组。 |

### `Table` 对象结构

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `name` | `string` | 是 | 表名。 |
| `primaryKey` | `string` | 否 | 主键字段名。 |
| `auto` | `boolean` | 否 | 主键是否自增。 |
| `fields` | `TableFieldMeta[]` | 否 | 表内除主键外的其他字段约束定义。 |

### `TableFieldMeta` 对象结构

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `name` | `string` | 是 | 字段名。 |
| `type` | `string` | 否 | 字段类型（如 `'number'`, `'string'`）。目前主要用于语义标记。 |
| `unique` | `boolean` | 否 | 是否建立唯一索引。 |
| `notNull` | `boolean` | 否 | 是否不允许为空。 |

### 示例

```typescript
await db.initDB({
  dname: 'shop_db',
  version: 2,
  tables: [
    {
      name: 'products',
      primaryKey: 'id',
      auto: true,
      fields: [
        { name: 'sku', unique: true, type: 'string' },
        { name: 'price', type: 'number' }
      ]
    }
  ]
});
```

---

## `createTable(table, version?)`

在现有的数据库中动态新增一张表。

- **`table`**: `Table` 结构对象，同上。
- **`version`**: `number`，可选。如果使用 IndexedDB，必须提供一个比当前更大的版本号。

---

## `dropTable(tableName, version?)`

删除指定的表及其所有数据。

- **`tableName`**: `string`，要删除的表名。
- **`version`**: `number`，可选。如果使用 IndexedDB，必须提供一个比当前更大的版本号。

---

## `delDB(dname?)`

彻底删除整个数据库及其下的所有表和数据。

- **`dname`**: `string`，可选。如果不传，则默认删除当前连接的数据库。