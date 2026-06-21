# 链式 API (Chain API)

如果你觉得每次都写嵌套的 Object 对象参数有些繁琐，或者你更偏爱类似 jQuery 或 Knex.js 的流式编程风格，WebDB 提供了**链式 API** 插件。

链式 API 会在底层自动将你的调用链拼装成标准的 `QueryOptions` 或 `UpdateType` 对象，然后交给核心引擎执行。

---

## 基本用法

所有的链式调用都以 `from(tableName)` 开始，以 `end()` 或 `view()` 结束。

### 1. 查询 (Select)

```typescript
// 相当于 db.select({ from: 'users', fields: ['id', 'name'], where: [{ age: { attr: '>', value: 18 } }] })
const res = await db.from('users')
  .where('age', '>', 18)
  .select(['id', 'name'])
  .end();
```

### 2. 多条件与 OR

在链式调用中，连续调用 `where()` 会被视为 `AND`，调用 `orWhere()` 会开启一个新的条件组 (即 `OR`)。

```typescript
// 查询: (age > 18 AND status = 'active') OR (role = 'admin')
const res = await db.from('users')
  .where('age', '>', 18)
  .where('status', '=', 'active')
  .orWhere('role', '=', 'admin')
  .select()
  .end();
```

### 3. 更新 (Update)

使用 `.update(setObject)` 可以直接触发更新操作。

```typescript
// 将所有 age > 18 的用户的 status 设为 active
const res = await db.from('users')
  .where('age', '>', 18)
  .update({ status: 'active' });
```

### 4. 删除 (Delete)

使用 `.delete()` 触发删除操作。

```typescript
// 删除 id 为 1 的用户
const res = await db.from('users')
  .where('id', '=', 1)
  .delete();
```

---

## 调试与视图 (view)

有时候你不确定自己拼写的链式语句生成的底层对象是否正确，你可以使用 `.view()` 代替 `.end()`。

`.view()` 不会真正去数据库执行查询，而是会把生成的 Options 对象打印并返回给你，非常适合调试。

```typescript
const options = db.from('users')
  .where('age', '>', 18)
  .join('left', 'departments', ['users.dept_id', 'departments.id'])
  .view();

console.log(options);
/* 输出:
{
  from: 'users',
  where: [{ age: { attr: '>', value: 18 } }],
  join: [{ type: 'left', table: 'departments', on: ['users.dept_id', 'departments.id'] }]
}
*/
```

---

## 支持的方法列表

- `from(tableName)`: 起点
- `where(field, operator, value)`: 增加 AND 条件
- `orWhere(field, operator, value)`: 增加 OR 条件
- `select(fields?)`: 指定查询字段
- `join(type, table, on)`: 多表联查
- `order(field, type)`: 排序
- `limit(num)`: 限制条数
- `groupBy(field)`: 分组
- `update(set)`: 执行更新
- `delete()`: 执行删除
- `end()`: 执行查询并返回结果
- `view()`: 仅返回生成的对象，不执行