# 数据变更 (Mutation)

本节介绍如何对表中的数据进行插入、更新和删除。

---

## `db.insert(options)`

向指定表中插入一条或多条数据。

### 参数 `InsertType`

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `into` | `string` | 是 | 目标表名。 |
| `values` | `Object[]` | 是 | 要插入的数据数组。必须是一个数组，哪怕只插入一条。 |

### 示例

```typescript
const res = await db.insert({
  into: 'users',
  values: [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 }
  ]
});

// res.result 通常为 true 表示插入成功
if (res.type === 0) {
  console.log('插入成功');
}
```

---

## `db.update(options)`

根据指定的条件更新表中的数据。

### 参数 `UpdateType`

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `from` | `string` | 是 | 目标表名。 |
| `set` | `Object` | 是 | 需要更新的键值对。例如 `{ status: 'inactive' }` |
| `where` | `Where` | 否 | 更新条件。如果不传 `where`，将会更新全表数据！（危险操作） |

### 示例

将 `id` 为 1 的用户的年龄修改为 26，并且将其状态设为 `verified`：

```typescript
const res = await db.update({
  from: 'users',
  set: {
    age: 26,
    status: 'verified'
  },
  where: [
    { id: 1 } // 等同于 { id: { attr: '=', value: 1 } }
  ]
});

// res.result 将返回被更新的行数据
```

---

## `db.del(options)`

根据指定条件删除表中的数据。

> **提示：** 为了避免与 JavaScript 关键字 `delete` 冲突，API 命名为 `del`。

### 参数 `DeleteType`

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `from` | `string` | 是 | 目标表名。 |
| `where` | `Where` | 否 | 删除条件。如果不传 `where`，将会清空全表数据！（危险操作） |

### 示例

删除所有状态为 `banned` 且创建时间早于某时间戳的用户：

```typescript
const res = await db.del({
  from: 'users',
  where: [
    {
      status: 'banned',
      created_at: { attr: '<', value: 1672531200000 }
    }
  ]
});

// res.result 通常为 true 表示删除成功
```

---

## 快捷便利方法

为了简化常见的 KV (Key-Value) 式操作，WebDB 在 `select` 和 `insert` 的基础上封装了两个便捷语法糖。

### `db.get(name)`
相当于执行 `SELECT * FROM {name}`。

```typescript
// 获取 configs 表中的所有数据
const res = await db.get('configs');
```

### `db.set(name, value)`
相当于执行单条记录的 `INSERT`。

```typescript
// 往 logs 表中插入一条记录
const res = await db.set('logs', { action: 'login', time: Date.now() });
```