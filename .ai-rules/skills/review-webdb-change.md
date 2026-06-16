# 审查 WebDB 代码变更

## 目的
当用户要求 review、检查风险、评估 PR 或分析当前修改时，使用本技能。

## 触发场景
- 用户说“review”、“帮我看下改动”、“检查风险”、“这个改动有没有问题”。
- 用户提交了查询、store、middleware、parser、build 或 chain 相关改动。
- 用户要求合并前检查。

## 工作流程
1. 查看 `git status --short`。
2. 用 `git diff --stat` 确认影响范围。
3. 对每个修改文件阅读 diff。
4. 根据修改位置阅读相关上下文文件，不只看 diff。
5. 优先找 bug、行为回归、类型破坏、跨包合同破坏、缺失测试。
6. 对查询/store 改动，检查 collection 和 localdb 是否需要同时调整。
7. 对公共 API 改动，检查 `packages/types`、chain、SQL middleware 和 README 是否受影响。
8. 对构建改动，检查 buildOptions、exports、dist/types 生成路径。
9. 输出按严重程度排序的问题。

## 输出规则
审查输出必须先列问题，再列总结。

推荐结构：

```text
发现的问题
开放问题
测试缺口
变更总结
```

每个问题应包含：

```text
严重程度
文件和行号
问题说明
为什么会出错
建议修复方向
```

## 风险检查清单
- 是否破坏 `AbstractDB` 合同。
- 是否破坏 `ResultData` 结构。
- 是否改变默认 active store。
- 是否让 SQL parser 输出和 core normalize 不匹配。
- 是否让 collection/localdb 行为不一致。
- 是否让 worker 模式无法构建。
- 是否误改 generated files。
- 是否缺少对应测试或验证。

## 验证
- 能运行测试时运行最小验证。
- 不能运行时说明原因。
- 如果没有发现问题，明确说“未发现明确问题”，并说明剩余风险或测试缺口。
