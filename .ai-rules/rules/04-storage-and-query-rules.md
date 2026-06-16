# 存储与查询规则

## 目的
本规则用于约束存储后端、CRUD、where、join、字段投影、更新和删除条件等行为。

## IndexedDB 后端
- `packages/collection` 负责 IndexedDB 行为。
- 数据结构变化必须通过版本升级完成。
- `openDb(name, version, source)` 是初始化和结构变更的核心入口。
- `createTable`、`dropTable`、`alterTable` 在必要时必须同步内部结构数据库。
- 内部结构数据库用于记录 database/table 元信息。
- 事务通过 `packages/collection/src/defination` 下的 helper 创建。
- 游标查询逻辑位于 `packages/collection/src/operation`。

## LocalDB 后端
- `packages/localdb` 负责 Web Storage 行为。
- 一个 database 存储为一个 JSON 文档。
- localdb 模拟版本、表、行、游标遍历和结构变化。
- localdb 不能假设 IndexedDB API 存在。
- collection 查询语义变化时，必须检查 localdb 是否需要保持一致。

## 查询规则
- `select` 由参数 normalize、打开 store、where 过滤、join、字段投影和结果收集组成。
- `where` 应保持当前数组条件组语义。
- `or` 和 `and` 语义不能因为优化被破坏。
- IndexedDB index/range 优化只能用于能准确表示为 `IDBKeyRange` 的条件。
- `like`、`in` 等复杂条件通常需要游标过滤。
- 字段投影应在查询和 join 结果收集之后执行。

## Join 规则
- join 依赖临时表状态。
- 当前支持 inner/join、left、right、cross join 等语义。
- 字段重名时使用 `table.field` 方式消歧。
- `TempTable` 负责记录中间表名、字段、配置和当前结果。
- 修改 left/right join 时必须保护未匹配侧数据的现有语义。

## 高风险区域
- `WhereManager.compareConditionValues` 很容易写反比较方向，必须用示例验证。
- `createRange` 必须符合 IndexedDB `IDBKeyRange` 语义。
- cursor 更新必须保留原行对象结构，除非需求明确要求改变。
- 带 where 的删除不能误清空整张表。
- 字段 alias 修改必须检查 chain 和 SQL parser 的兼容性。

## 示例
新增一个 where 操作符时，应检查：

```text
1. packages/types 中的 where 类型
2. core normalize
3. collection range 创建
4. collection cursor 比较
5. localdb cursor 比较
6. SQL parser 映射，如 SQL 也支持该操作符
```

## 验证
- 验证单表 `select`。
- 验证多个 where 条件组。
- 验证相同 where 条件下的 update/delete。
- 如果修改 join，至少验证一个 join 场景。
