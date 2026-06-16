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
