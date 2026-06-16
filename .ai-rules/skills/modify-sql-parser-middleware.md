# 修改 SQL Parser 与 Middleware

## 目的
当修改 SQL 解析、SQL 到对象参数转换、对象参数到 SQL 转换、SQL middleware 或 parser grammar 时，使用本技能。

## 触发场景
- 用户要求支持新的 SQL 语法。
- 用户询问 `db.sql()` 为什么可用或不可用。
- 用户要求修改 `middle-parse-sql`。
- 用户要求修改 `middle-transform-sql`。
- 用户要求修改 `compiler/parser`。

## 工作流程
1. 先判断需求属于 SQL 解析、SQL middleware dispatch，还是反向 SQL 生成。
2. SQL 解析问题先读 `middles/middle-parse-sql/src/index.ts`。
3. 读取 parser 入口 `compiler/parser/src/index.ts`。
4. 需要 grammar 时再读 `compiler/parser/fragment`、`compiler/parser/peg`、`compiler/parser/scripts`。
5. 如果涉及旧的 sqlite-parser 逻辑，读 `middles/middle-parse-sql/src/sqlite.ts`。
6. 反向转换问题读 `middles/middle-transform-sql/src/transform/transform.ts`。
7. 确保生成对象参数符合 `packages/types/src/db`。
8. 确保 core normalize 能接受生成对象。
9. 给出 SQL 输入和期望对象输出示例。
10. grammar 输出属于需求范围时，重新构建 parser artifact。

## 实现规则
- `db.sql(sqlString)` 本身不足以执行 SQL，必须有 middleware/parser 把 SQL 转成可执行对象参数。
- SQL parser 输出必须映射到现有 `SupportCapacity`。
- SQL field alias 必须符合字段投影合同。
- SQL where 输出必须符合项目的条件组数组结构。
- 不支持的语法应给出清晰失败信息，不应悄悄返回空对象，除非必须保持历史行为。

## 示例
SQL：

```sql
select id, name from users where age > 18
```

概念上应转为：

```ts
{
  type: SupportCapacity.SELECT,
  data: {
    from: 'users',
    fields: ['id', 'name'],
    where: [
      {
        age: { attr: '>', value: 18 }
      }
    ]
  }
}
```

SQL：

```sql
insert into users (name, age) values ('a', 18)
```

概念上应转为：

```ts
{
  type: SupportCapacity.INSERT,
  data: {
    into: 'users',
    values: [{ name: 'a', age: 18 }]
  }
}
```

## 验证
- 运行 `npm run check`。
- grammar 变化后运行 parser 构建。
- SQL 转换变化至少验证 select、insert、update、delete。
- 确认 `db.sql()` 仍经过 middleware request 阶段。
