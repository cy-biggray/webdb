# 构建与发布包

## 目的
当构建、验证、打包或准备发布本 workspace 的包时，使用本技能。

## 触发场景
- 用户要求构建某个包或所有包。
- 用户要求分析构建失败。
- 用户要求发布包。
- 用户修改了 exports、buildOptions、worker、parser 或公共类型。

## 工作流程
1. 查看 `git status --short`，识别无关本地修改。
2. 阅读目标包的 `package.json`。
3. 检查 `buildOptions` 中的 formats、types、worker、language、command、extra entry。
4. 必要时阅读 `scripts/build.js`、`scripts/build-package.js`、`scripts/utils.js`、`rollup.config.js`。
5. 优先运行最小相关验证。
6. TypeScript 修改运行 `npm run check`。
7. 目标包构建使用 `npm run packages -- -m=<module> --<module>=<package>`。
8. worker 修改运行 worker 构建链路。
9. parser 修改运行 parser 构建。
10. 检查生成产物只用于验证，不把生成产物作为主要编辑目标。

## 命令示例
构建主包：

```bash
npm run packages -- -m=packages --packages=dswda
```

构建 core：

```bash
npm run packages -- -m=packages --packages=core
```

构建 chain 插件：

```bash
npm run packages -- -m=plugins --plugins=chain
```

构建全部中间件：

```bash
npm run middles
```

构建 parser：

```bash
npm run parser
```

构建 worker 插件：

```bash
npm run worker
```

## 发布规则
- 未经用户明确要求，不发布。
- 未经用户明确要求，不改版本号。
- 发布前检查版本、exports、dist、类型声明和 lockfile 影响。
- 保留用户已有修改，不擅自清理 dirty files。

## 验证
- 记录运行过的命令和结果。
- 如果命令失败，提取第一个可行动错误并映射到源文件。
