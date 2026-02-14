# dswda

浏览器端数据存储解决方案。

`dswda` 提供统一 API 来管理多种浏览器存储后端，当前内置 `indexeddb` 和 `localdb`，同时支持对象式 CRUD、SQL 中间件、链式 API、自定义 store、插件和 Worker 执行模式。

## 为什么用 dswda

- 用一套 API 操作多个浏览器存储后端
- 同时支持对象式查询和 SQL 输入
- 可以按项目需要接入中间件、链式 API 和自定义 store
- 可以在 `indexeddb` 和 `localdb` 之间切换，而不用重写业务层

## 安装

```bash
npm i dswda
```

如果你要直接写 SQL，再安装：

```bash
npm i @dswda/middle-parse-sql
```

## 30 秒上手

```ts
import { createDB, appStart } from 'dswda';

const app = createDB();
const db = appStart(app);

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

await db.insert({
  into: 'users',
  values: [
    { id: 1, name: 'Alice', age: 18 },
    { id: 2, name: 'Bob', age: 20 }
  ]
});

const result = await db.select({
  from: 'users',
  where: [{ age: { attr: '>', value: 18 } }]
});

console.log(result);
```

查询结果的结构大致如下：

```ts
{
  type: 0,
  result: [
    { id: 2, name: 'Bob', age: 20 }
  ]
}
```

## SQL 示例

```ts
import { createDB, appStart } from 'dswda';
import parseSql from '@dswda/middle-parse-sql';

const app = createDB();
app.addMiddle(parseSql());

const db = appStart(app);

const result = await db.sql(
  "select id, name from users where status in ('active', 'archived')"
);

console.log(result);
```

如果你更偏向对象式 API，可以一直使用 `select / insert / update / del`。
如果你更希望接收 SQL 输入，可以注册 SQL 中间件后统一走 `db.sql()`。

## 核心能力

- 数据库与表结构：`initDB()`、`createDB()`、`createTable()`、`alterTable()`、`dropTable()`、`delDB()`
- 数据操作：`select()`、`insert()`、`update()`、`del()`、`sql()`、`get()`、`set()`
- 查询能力：`where`、`order`、`limit`、`groupBy`、`having`、`join`
- 中间件与插件：SQL 解析、SQL 反向转换、日志、加密、解密
- 自定义扩展：自定义 store、自定义插件、链式 API

## 内置 store

当前内置两个 store：

- `indexeddb`
- `localdb`

默认激活的是 `indexeddb`。你可以在运行时切换：

```ts
db.switchOrigin('localdb');
```

## SQL 支持范围

当前 parser 已支持常见 SQL 子集：

- `SELECT` / `INSERT` / `UPDATE` / `DELETE`
- `CREATE` / `ALTER` / `RENAME` / `DROP`
- `WHERE` / `JOIN` / `ORDER BY` / `LIMIT`
- `GROUP BY` / `HAVING`
- `LIKE` / `IN` / `BETWEEN` / `IS NULL`

它的定位是浏览器端对象存储方案，不是通用数据库系统，也不追求完整数据库方言兼容。

## 返回结果

所有主要 API 都返回统一的 `ResultData` 结构：

```ts
type ResultData<R> = {
  type: 0 | 1 | -1;
  result: R;
};
```

常见结果类型：

- 查询：`Array<T>`
- 插入：`boolean`
- 删除：`boolean`
- 更新：`Array<T>`
- 建库 / 建表 / 改表：结构变更结果对象

## 文档

- [快速开始](./docs/快速开始.md)
- [对象式 API 使用](./docs/对象式API使用.md)
- [SQL 与中间件](./docs/SQL与中间件.md)
- [链式 API 与扩展](./docs/链式API与扩展.md)
- [自定义 Store](./docs/自定义Store.md)
- [构建与开发](./docs/构建与开发.md)

## 仓库结构

```text
packages/dswda        主包入口
packages/core         核心调度层
packages/collection   IndexedDB 后端
packages/localdb      Web Storage 后端
packages/shared       公共工具与 middleware 基础设施
packages/types        公共类型与 store 合同
middles/*             中间件包
plugins/*             插件包
compiler/*            parser / pffe / 构建工具
compiler-plugin/*     构建插件
```

## 开发命令

```bash
npm run check
npm test
npm run parser
npm run build
```

## 许可证

本项目基于 [MIT](https://zh.wikipedia.org/wiki/MIT%E8%A8%B1%E5%8F%AF%E8%AD%89) 发布。
