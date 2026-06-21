# SQL 解析中间件

WebDB 提供了一个核心扩展：**SQL 解析中间件 (`@dswda/middle-parse-sql`)**。

通过它，你可以直接向 WebDB 传入原生的 SQL 字符串，WebDB 会自动将其解析并转换为底层的对象式查询参数。

> **注意：** `db.sql()` 只是一个入口。如果不注册本中间件，直接调用 `db.sql()` 是没有任何效果的。

---

## 安装

SQL 解析器作为一个独立的包发布，你需要单独安装：

```bash
npm i @dswda/middle-parse-sql
```

## 注册与使用

```typescript
import { createDB, appStart } from 'dswda';
import parseSql from '@dswda/middle-parse-sql';

const app = createDB();

// 注册 SQL 解析中间件
app.addMiddle(parseSql());

const db = appStart(app);

// 现在你可以直接执行 SQL 了
const result = await db.sql(
  "SELECT id, name FROM users WHERE status IN ('active', 'archived') ORDER BY created_at DESC"
);

console.log(result);
```

---

## 它的工作原理是什么？

正如在 [中间件机制](./middleware.md) 中提到的，`@dswda/middle-parse-sql` 是一个拦截器。

当你调用 `db.sql("SELECT * FROM users WHERE age > 18")` 时：
1. 请求被中间件拦截。
2. 内部的词法解析器 (基于 Peggy 构建) 会将 SQL 字符串转换成 AST（抽象语法树）。
3. 中间件将 AST 转换为 WebDB 能听懂的对象格式：`{ from: 'users', where: [{ age: { attr: '>', value: 18 } }] }`。
4. 中间件将操作类型从 `sql` 篡改为 `select`，然后放行给底层的 IndexedDB 引擎执行。

---

## 支持的 SQL 语法范围

当前 SQL 解析器支持常见的 SQL 子集：

- **数据查询 (DQL)**: `SELECT`, `WHERE`, `JOIN`, `ORDER BY`, `LIMIT`, `GROUP BY`, `HAVING`
- **数据操作 (DML)**: `INSERT INTO`, `UPDATE`, `DELETE`
- **数据定义 (DDL)**: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`
- **操作符**: `=`, `!=`, `>`, `<`, `>=`, `<=`, `LIKE`, `IN`, `BETWEEN`, `IS NULL`, `IS NOT NULL`, `AND`, `OR`

### 不支持的语法 (限制)
它的定位是**前端对象存储引擎的映射器**，而不是通用关系型数据库，因此它不支持：
- 复杂的嵌套子查询 (Sub-queries)。
- 存储过程 (Stored Procedures)、触发器 (Triggers) 或视图 (Views)。
- 服务端特有的内置函数 (如 `NOW()`, `RAND()`)。