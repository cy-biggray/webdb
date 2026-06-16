# 分析 WebDB 架构

## 目的
当用户要求理解、解释、审查或记录 `webdb` 仓库架构时，使用本技能。

## 触发场景
- 用户要求分析项目架构。
- 用户询问模块之间的关系。
- 用户询问某个功能应该放在哪里实现。
- 用户要求写项目文档或架构说明。

## 工作流程
1. 阅读根目录 `package.json`、`pnpm-workspace.yaml`、`tsconfig.json`、`rollup.config.js`。
2. 识别 workspace 包、依赖关系和 `buildOptions`。
3. 先读对外入口：`packages/dswda/src/index.ts`、`packages/dswda/src/polymorphic.ts`、`packages/core/src/index.ts`。
4. 沿 core 链路阅读 `constructor.ts`、`manager.ts`、`builtInStore.ts`、middleware、lock、worker dispatch。
5. 阅读 `packages/collection/src` 和 `packages/localdb/src`。
6. 阅读各后端 `operation` 目录下的查询和写入逻辑。
7. 阅读 `middles/*/src` 下的中间件。
8. 阅读 `plugins/chain/src` 下的 chain 入口和 chain class。
9. 只有在构建、SQL parser、worker 相关问题中才深入 `compiler/*` 和 `compiler-plugin/*`。
10. 输出分层、职责、运行链路、扩展点和风险点。

## 输出结构
优先使用：

```text
概览
分层
运行链路
包职责
扩展点
风险点
建议下一步
```

## 示例
分析 `select` 时，应覆盖：

```text
core 参数 normalize -> active store dispatch -> collection/localdb select -> where manager -> join -> field projection
```

分析 SQL 时，应覆盖：

```text
middle-parse-sql -> @dswda/parser -> 对象式 query options -> core API dispatch
```

## 验证
- 输出前检查 worktree 是否已有修改。
- 如果读取的是已修改文件，要说明结论基于当前工作区状态。
- 如果 collection 和 localdb 行为不同，要明确指出差异。
