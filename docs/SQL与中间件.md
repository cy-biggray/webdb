# SQL 与中间件

`db.sql()` 本身只是一个统一入口。要让 SQL 真正被解析成对象式查询参数，需要注册 `@dswda/middle-parse-sql`。

## 安装

```bash
npm i @dswda/middle-parse-sql
```

## 接入方式

```ts
import { createDB, appStart } from 'dswda';
import parseSql from '@dswda/middle-parse-sql';

const app = createDB();
app.addMiddle(parseSql());

const db = appStart(app);
```

## 使用 SQL

```ts
const result = await db.sql(
  "select id, name from users where status in ('active', 'archived')"
);
```

解析成功后，`sql()` 最终也会返回统一结果结构：

```ts
{
  type: 0,
  result: [
    { id: 1, name: 'Alice' },
    { id: 3, name: 'Carol' }
  ]
}
```

## 当前支持的主要语法

- `SELECT` / `INSERT` / `UPDATE` / `DELETE`
- `CREATE` / `ALTER` / `RENAME` / `DROP`
- `JOIN` / `ORDER BY` / `LIMIT`
- `GROUP BY` / `HAVING`
- `LIKE` / `IN` / `BETWEEN` / `IS NULL`

## 说明

当前 SQL 能力的目标是“把 SQL 映射为 `dswda` 的对象式查询参数”，不是完整数据库执行引擎。

这意味着：

- 适合在浏览器端统一接收 SQL 输入
- 适合把 SQL 翻译到 `dswda` 的查询模型
- 不适合拿来替代通用数据库的完整 SQL 方言支持

> **注意：** 目前官方提供的中间件仅有 `@dswda/middle-parse-sql` (SQL解析)。像 SQL 反向转换 (`middle-transform-sql`)、日志、加密等中间件能力，您可以利用 `app.addMiddle()` 提供的标准中间件机制自行扩展实现。
