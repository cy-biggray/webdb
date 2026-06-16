# Lint、格式化与测试规则

## 目的
本规则约束 lint、format、测试和验证行为，避免无关格式化和低信号测试。

## Lint 规则
- 项目使用 ESLint 和 Prettier。
- 不要为了通过 lint 大面积格式化无关文件。
- 修改 TypeScript 源码后优先运行 `npm run check`。
- 修改 lint 配置前必须确认影响范围。
- 不要随意关闭 lint 规则；如果必须关闭，应限制到最小行或最小块。

## 格式化规则
- 保持文件现有格式风格。
- 不因为一个小改动触发全仓库格式化。
- 新增 Markdown rule/skill 使用清晰标题、短段落、示例和验证步骤。
- 生成文件由工具生成，不手动格式化。

## 测试规则
- 当前仓库测试覆盖有限，修改行为时应补充最小可验证样例。
- 查询相关改动至少覆盖单表查询和异常/边界场景。
- where 改动应覆盖命中、不命中、多个条件组。
- join 改动应覆盖字段重名和未匹配行。
- SQL 改动应覆盖 select、insert、update、delete 的最小示例。
- 构建脚本改动应至少运行目标包构建。

## 验证优先级
按风险从小到大选择：

```text
1. 相关单元或示例
2. npm run check
3. 目标包构建
4. 全量构建
```

## 示例
修改 `packages/collection/src/operation/where/index.ts` 后，至少验证：

```text
age = 18
age > 18
name like 'a'
where group A or where group B
```

修改 SQL parser 后，至少验证：

```sql
select id from users where age > 18
insert into users (name) values ('a')
update users set name = 'b' where id = 1
delete from users where id = 1
```

## 输出要求
- 最终回复用户时说明运行了哪些验证。
- 如果没有运行测试，必须说明原因。
- 如果验证失败，优先给出第一个可行动错误。
