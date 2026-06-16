# 构建与发布规则

## 目的

本规则描述本仓库的构建、打包、worker、类型生成和发布约束。

## 构建模型

- 仓库使用 pnpm workspace。
- 主构建脚本是 `scripts/build.js`。
- Rollup 配置从 `rollup.config.js` 编译/加载。
- 每个包的构建行为由 `package.json > buildOptions` 控制。
- 支持的输出格式包括 `esm-bundler`、`esm-bundler-prod`、`cjs`、`cjs-prod`、`global`、`global-prod`。
- 当 `buildOptions.types` 允许时，通过 API Extractor 生成和合并类型声明。
- 包入口文件通常由模板生成，除非 build options 禁用。

## Worker 构建

- worker 模式是构建链路的一部分。
- `packages/shared/src/workpool.ts` 使用 `webworker::@dswda/collection`。
- `compiler-plugin/worker` 负责转换 worker import 并内联 worker 代码。
- `packages/collection` 可根据 `buildOptions` 生成 worker artifact。

## 包边界

- 新增跨包 import 前，必须检查 package manifest 中的依赖关系。
- 公共导出变化必须同步检查入口文件、exports 和类型输出。
- 构建脚本应保持对 `packages`、`middles`、`plugins`、`compiler`、`compiler-plugin` 的通用性。

## 常用命令

按目标选择最小命令：

```bash
npm run check
npm run packages -- -m=packages --packages=dswda
npm run packages -- -m=packages --packages=core
npm run packages -- -m=middles
npm run packages -- -m=plugins
npm run parser
npm run pffe
npm run worker
```

## 发布规则

- 未经用户明确要求，不修改版本号。
- 未经用户明确要求，不发布包。
- 发布前必须检查 package version、exports、dist、types、依赖版本和 lockfile 影响。
- 不直接手写发布产物，除非用户明确要求修复生成内容。

## 示例

修改 `plugins/chain/src/index.ts` 后，优先运行目标插件构建：

```bash
npm run packages -- -m=plugins --plugins=chain
```

## 验证

- TypeScript 源码变化先运行 `npm run check`。
- 包入口或构建配置变化运行目标包构建。
- worker 相关变化运行 worker 构建链路。

## API Extractor 版本策略

- 当前项目暂时固定使用 `@microsoft/api-extractor@7.18.4`。
- 当前项目 TypeScript 版本解析为 `4.9.x`，而 API Extractor `7.18.4` 内置 TypeScript `4.3.5`，因此构建时出现版本提示是已知问题，不应仅因为该提示就直接升级 API Extractor。
- 不要孤立升级 API Extractor 到较新版本。实测较新版本会更严格地追踪 workspace 包声明入口，如果 `@dswda/types` 等包的 `package.json` 仍指向 `src/index.ts`，可能导致 API Extractor 追到源码 `.ts`，出现 `ae-wrong-input-file-type` 或内部声明分析错误。
- 升级 API Extractor 前，必须先完成包发布结构治理：
  - 每个 workspace package 明确 `types` 字段。
  - `exports` 中补齐或规范 `types` 条目。
  - 避免 public package 的 `main` / `types` / `exports` 指向 `src/*.ts`。
  - 确保 API Extractor 分析的是生成后的 `.d.ts`，而不是源码 `.ts`。
  - 确认 `@dswda/types` 是公共类型的单一来源，并且声明产物可被其它包稳定解析。
- 在完成上述治理前，优先通过固定兼容的 `@types/node` 版本、修复真实类型告警、清理循环依赖来保持构建稳定。

示例：

```text
正确：先修复 package.json 的 types/exports 和声明产物路径，再评估 API Extractor 升级。
错误：只看到 “consider upgrading API Extractor” 提示，就直接把 API Extractor 升到最新版。
```
