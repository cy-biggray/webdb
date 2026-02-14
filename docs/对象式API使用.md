# 对象式 API 使用

`dswda` 的主入口是 `createDB()` 和 `appStart()`。

## 创建应用并启动

```ts
import { createDB, appStart } from 'dswda';

const app = createDB();
const db = appStart(app);
```

## 初始化数据库

```ts
await db.initDB({
  dname: 'demo',
  version: 1,
  tables: [
    {
      name: 'users',
      primaryKey: 'id',
      auto: true,
      fields: [
        { name: 'id', unique: true, type: 'number' },
        { name: 'name', type: 'string' },
        { name: 'age', type: 'number' }
      ]
    }
  ]
});
```

## 插入数据

```ts
await db.insert({
  into: 'users',
  values: [
    { id: 1, name: 'Alice', age: 18 },
    { id: 2, name: 'Bob', age: 20 }
  ]
});
```

## 查询数据

```ts
const result = await db.select({
  from: 'users',
  where: [{ age: { attr: '>', value: 18 } }],
  order: 'desc',
  limit: 20
});
```

查询返回值示例：

```ts
{
  type: 0,
  result: [
    { id: 2, name: 'Bob', age: 20 }
  ]
}
```

## 更新与删除

```ts
await db.update({
  from: 'users',
  set: { age: 21 },
  where: [{ id: { attr: '=', value: 2 } }]
});

await db.del({
  from: 'users',
  where: [{ id: { attr: '=', value: 2 } }]
});
```

## 常用方法

- `initDB()`
- `createDB()`
- `createTable()`
- `alterTable()`
- `dropTable()`
- `select()`
- `insert()`
- `update()`
- `del()`
- `get()`
- `set()`
- `switchOrigin()`
- `storeNames()`

## 返回值约定

主要 API 都返回统一结构：

```ts
{
  type: 0 | 1 | -1,
  result: unknown
}
```

常见含义：

- 查询：`result` 是数组
- 插入：`result` 通常是 `true`
- 删除：`result` 通常是 `true`
- 更新：`result` 通常是更新后的数组或结果集合
