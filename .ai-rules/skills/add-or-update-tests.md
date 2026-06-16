# 添加或更新测试

## 目的
当用户要求补测试、修测试、增加示例验证，或代码改动需要测试保护时，使用本技能。

## 触发场景
- 用户要求“补测试”、“加用例”、“验证这个行为”。
- 修改了 query、where、join、SQL parser、store 后端、chain API。
- 修复 bug 后需要防止回归。

## 工作流程
1. 查找现有测试目录和示例：`test`、各包 `example`、parser `test`。
2. 确认仓库当前测试运行方式。
3. 根据改动选择最小测试层级：类型检查、单包示例、parser 用例、浏览器示例。
4. 编写能证明行为的最小用例。
5. 对 bug 修复，先写失败用例，再修复代码。
6. 运行相关验证。
7. 在最终回复中说明覆盖了什么场景。

## 测试场景建议
查询相关：

```text
单表全量查询
等值 where
范围 where
like/in
多个 where 条件组
字段投影和 alias
```

join 相关：

```text
inner join
left join 未匹配行
right join 未匹配行
字段重名
join + where
```

SQL 相关：

```text
select
insert
update
delete
where
join
limit/order
```

store 相关：

```text
initDB
createTable
dropTable
alterTable
insert/select/update/delete
useSize/residueSize feature detection
```

## 实现规则
- 测试应聚焦行为，不做无关快照。
- 测试数据要小而可读。
- 测试名称要说明业务场景。
- 如果当前仓库没有完整测试框架，优先补充可运行示例或最小验证脚本。

## 验证
- 运行对应测试命令。
- 至少运行 `npm run check`，如果改动涉及类型或 public API。
- 如果无法自动测试浏览器 API，说明需要人工浏览器验证的步骤。
