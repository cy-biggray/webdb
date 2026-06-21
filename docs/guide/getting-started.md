# 快速上手

本指南将带你在 30 秒内完成 WebDB 的安装、初始化，并运行你的第一个数据库查询。

---

## 1. 安装

WebDB 的主包名为 `dswda`。

使用你偏好的包管理器进行安装：

```bash
npm install dswda
# 或
pnpm add dswda
# 或
yarn add dswda
```

*(注意：如果你需要直接执行 SQL 字符串，还需要安装解析器，详见 [SQL 解析中间件](../advanced/sql-parser.md))*

---

## 2. 初始化数据库与表结构

在使用数据库之前，我们需要创建一个应用实例，并定义好我们的“表结构”。

```typescript
import { createDB, appStart } from 'dswda';

// 1. 创建应用实例
const app = createDB();

// 2. 启动应用并获取统一 API 管理器 (db)
const db = appStart(app);

// 3. 初始化数据库结构
await db.initDB({
  dname: 'my_demo_db',   // 数据库名称
  version: 1,            // 数据库版本（修改表结构时需递增）
  tables: [
    {
      name: 'users',     // 表名
      primaryKey: 'id',  // 主键
      auto: true,        // 主键是否自增
      fields: [
        { name: 'id', unique: true, type: 'number' },
        { name: 'name', type: 'string' },
        { name: 'age', type: 'number' }
      ]
    }
  ]
});

console.log('数据库初始化成功！');
```

---

## 3. 插入数据 (Insert)

表创建好后，我们可以往 `users` 表里插入一些测试数据。

```typescript
const insertRes = await db.insert({
  into: 'users',
  values: [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 18 },
    { name: 'Carol', age: 30 }
  ]
});

// 返回结果：{ type: 0, result: true }
console.log('插入结果:', insertRes);
```

---

## 4. 查询数据 (Select)

现在，让我们来执行一个带有 `Where` 条件的查询，找出年龄大于 20 岁的用户。

```typescript
const selectRes = await db.select({
  from: 'users',
  where: [
    { 
      age: { attr: '>', value: 20 } 
    }
  ]
});

if (selectRes.type === 0) {
  // result 将包含 Alice 和 Carol 的数据
  console.log('查询到的用户:', selectRes.result);
} else {
  console.error('查询失败');
}
```

---

## 统一的返回结果结构

你会发现，无论是 `insert` 还是 `select`，WebDB 都会返回一个标准的 `ResultData` 结构。这也是 WebDB 为了抹平不同引擎差异所做的规范：

```typescript
type ResultData<R> = {
  type: 0 | 1 | -1;  // 0: 成功, -1: 失败
  result: R;         // 成功时的返回载荷 (查询时为数组，写入时通常为 boolean)
  message?: any;     // 失败时的错误信息或原生事件对象
};
```

---

## 恭喜！

你已经成功掌握了 WebDB 的基础用法！

接下来，你可以：
- 深入了解 [对象式查询的详细参数](../api/query.md)（学习如何使用 Join 和 Order）。
- 了解 WebDB 的 [核心架构与概念](./core-concepts.md)。