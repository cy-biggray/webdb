# 修改查询、Where 与 Join

## 目的
当修改查询行为、where 匹配、join、字段投影、按条件更新或按条件删除时，使用本技能。

## 触发场景
- 用户要求修复或新增 `select` 行为。
- 用户提到 `where`、`join`、`left join`、`right join`、`cross join`、`like`、`in`、range 查询。
- 用户要求修改查询结果字段、alias 或字段冲突处理。
- 用户要求修复 update/delete 的条件匹配。

## 工作流程
1. 查看 `git status --short`，确认是否有用户已有修改。
2. 阅读 `packages/core/src/help.ts`，确认参数 normalize 行为。
3. 阅读 `packages/collection/src/operation/index.ts`。
4. 阅读 `packages/collection/src/operation/select.ts`。
5. 阅读 `packages/collection/src/operation/where/index.ts` 和 `where/help.ts`。
6. 阅读 `packages/collection/src/operation/join/index.ts`。
7. 阅读 `packages/collection/src/operation/datascraps.ts`，确认字段投影。
8. 检查 `packages/localdb/src/operation` 下的对应实现。
9. 判断改动属于 core normalize、后端查询、SQL parser 还是 chain 参数生成。
10. 做最小源代码修改，保持公共 API 形状稳定。
11. 补充或更新最小测试/示例。

## 实现规则
- 不修改公共查询参数名，除非同步更新 `packages/types`。
- collection 和 localdb 行为应尽量一致。
- 只有在 IndexedDB 可以准确表示时才使用 `IDBKeyRange`。
- 复杂条件使用 cursor filtering 兜底。
- join 字段重名时保留 `table.field` 消歧行为。
- 修改 join 逻辑时保护 `TempTable` 的现有职责。

## 示例
新增 `age > 18` 支持时，检查：

```text
where 操作符类型
core normalize
collection range 创建
collection cursor 比较
localdb cursor 比较
SQL parser 映射，如 SQL 需要支持
```

修复字段 alias 时，检查：

```text
packages/collection/src/operation/datascraps.ts
packages/types/src/db/field.ts
plugins/chain/src/chain/select-chain.ts
SQL parser field 输出
```

## 验证
- 运行 `npm run check`。
- 验证单表查询。
- 验证 IndexedDB index 条件。
- 验证非 index 条件。
- 修改 join 时验证至少一个 join 场景。
- 修改 where 时验证 update/delete。
