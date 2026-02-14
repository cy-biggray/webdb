# dswda Parser Toolchain

用于 `dswda/webdb` 的两类工具：

- `@dswda/parser`：把 SQL 解析成对象式查询结构
- `@dswda/pffe`：把 Peggy grammar 片段合并成单文件 grammar

如果你只想在项目里直接解析 SQL，安装 `@dswda/parser` 就够了。
如果你还想自己拆 grammar、裁剪动作、重新生成 parser，再使用 `@dswda/pffe`。

## 快速示例

```ts
import Parser from '@dswda/parser';

const parser = new Parser();
const result = parser.parse(
  "select id, name from users where status in ('active', 'archived') order by id desc limit 20"
);

console.log(result);
```

## 什么时候用哪个包

### `@dswda/parser`

适合这些场景：

- 你要把 SQL 转成 `dswda/webdb` 能消费的对象参数
- 你需要支持常见 CRUD、DDL 和基础 where/join/group 语法
- 你希望直接在业务代码里调用 `parse()`

### `@dswda/pffe`

适合这些场景：

- 你把 grammar 拆成了多个 `.peggy` 文件
- 你希望用 `import` 组织 grammar
- 你要按动作裁剪 grammar，只生成更小的 parser
- 你要基于现有 grammar 自己做一条 parser 构建链

## 文档

- [快速开始](./docs/快速开始.md)
- [解析器使用说明](./docs/解析器使用说明.md)
- [语法片段构建器使用说明](./docs/语法片段构建器使用说明.md)
- [命令行与构建说明](./docs/命令行与构建说明.md)

## 当前能力

`@dswda/parser` 当前支持：

- `SELECT` / `INSERT` / `UPDATE` / `DELETE`
- `CREATE` / `ALTER` / `RENAME` / `DROP`
- `WHERE` / `JOIN` / `ORDER BY` / `LIMIT`
- `GROUP BY` / `HAVING`
- `LIKE` / `IN` / `BETWEEN` / `IS NULL` / `IS NOT NULL`

它的定位是“面向 `dswda/webdb` 的 SQL 子集解析器”，不是通用完整 SQL 方言解析器。
