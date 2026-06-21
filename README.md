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

如果你要按包使用能力，可以按需安装：

```bash
npm i dswda
npm i @dswda/middle-parse-sql
```

- `dswda`：默认推荐安装入口，包含主 API 与默认使用方式
- `@dswda/middle-parse-sql`：需要 `db.sql()` 时安装并注册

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
- 中间件与插件：当前提供 SQL 解析中间件 (`@dswda/middle-parse-sql`)
- 自定义扩展：自定义 store、自定义插件、链式 API

## 内置 store

当前内置两个 store：

- `indexeddb`
- `localdb`

默认激活的是 `indexeddb`。你可以在运行时切换：

```ts
db.switchOrigin('localdb');
```

## Worker 使用

如果你希望把部分存储执行放到 Worker 中，可以在浏览器支持 Worker 的前提下启用对应能力。

- Worker 更适合较重的查询或希望减少主线程阻塞的场景
- 不同浏览器对 Worker、IndexedDB 和 Blob URL 的支持存在差异
- 如果你的运行环境不支持 Worker，建议先以非 Worker 模式接入

`dswda` 的 Worker 能力属于浏览器端增强能力，不要求所有项目默认开启。

## SQL 支持范围

当前 parser 已支持常见 SQL 子集：

- `SELECT` / `INSERT` / `UPDATE` / `DELETE`
- `CREATE` / `ALTER` / `RENAME` / `DROP`
- `WHERE` / `JOIN` / `ORDER BY` / `LIMIT`
- `GROUP BY` / `HAVING`
- `LIKE` / `IN` / `BETWEEN` / `IS NULL`

它的定位是浏览器端对象存储方案，不是通用数据库系统，也不追求完整数据库方言兼容。

## 限制说明

- `SQL` 支持的是面向浏览器存储场景的常用子集，不等同于完整数据库方言。
- 官方目前仅提供 `middle-parse-sql` (SQL 解析) 中间件。
- `indexeddb`、`localdb` 和 `worker` 能力都受浏览器环境约束。
- `localdb` 基于 Web Storage，更适合轻量数据或兼容兜底场景。
- 如果你依赖复杂事务、服务端并发控制或完整 SQL 方言，这个项目不适合作为替代品。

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

- [指南：介绍与核心概念](./docs/guide/introduction.md)
- [指南：快速上手](./docs/guide/getting-started.md)
- [指南：存储引擎](./docs/guide/store-engines.md)
- [API 参考：库表操作](./docs/api/database.md)
- [API 参考：数据查询](./docs/api/query.md)
- [API 参考：数据变更](./docs/api/mutation.md)
- [API 参考：链式 API](./docs/api/chain.md)
- [进阶：中间件机制](./docs/advanced/middleware.md)
- [进阶：SQL 解析中间件](./docs/advanced/sql-parser.md)
- [进阶：自定义 Store](./docs/advanced/custom-store.md)
- [项目：架构与开发](./docs/project/architecture.md)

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

## 发布与本地开发

- 仓库使用 `pnpm workspace` 组织多包开发，根目录见 [pnpm-workspace.yaml](./pnpm-workspace.yaml)
- 正式发布使用仓库脚本统一处理版本与依赖改写，而不是建议在子包目录直接裸 `npm publish`
- `scripts/release.js` 会在发布前更新目标包版本，并同步改写内部 `@dswda/*` 依赖为真实版本号
- 日常本地开发优先使用 workspace 工作流；发布产物再交给发布脚本收口

## 许可证

本项目基于 [MIT](https://zh.wikipedia.org/wiki/MIT%E8%A8%B1%E5%8F%AF%E8%AD%89) 发布。
