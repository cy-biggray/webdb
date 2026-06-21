# 贡献指南 (Contributing)

非常欢迎你为 WebDB 贡献代码！无论是修复 Bug、增加新特性，还是完善文档，我们都非常感激。

在开始之前，请花几分钟阅读本指南。

---

## 本地开发环境搭建

1. **环境要求**：确保你的机器上安装了 Node.js (>= 16) 和 `pnpm`。
2. **克隆仓库**：
   ```bash
   git clone https://github.com/your-org/webdb.git
   cd webdb
   ```
3. **安装依赖**：
   ```bash
   pnpm install
   ```

---

## 常用开发命令

WebDB 使用自定义的脚本 (`scripts/`) 来调度 Monorepo 的构建。

### 1. 类型检查
在提交代码前，请务必运行全局类型检查：
```bash
npm run check
```

### 2. 构建核心包
如果你修改了 `packages/dswda` 或 `packages/core`，你需要重新构建：
```bash
npm run packages -- -m=packages --packages=dswda
npm run packages -- -m=packages --packages=core
```

### 3. 构建中间件或插件
```bash
npm run middles
npm run plugins
```

### 4. 构建 SQL 解析器
如果你修改了 `compiler/parser` 下的 Peggy 语法规则，你需要重新生成解析器：
```bash
npm run parser
```

---

## 提交代码规范

1. **分支管理**：请基于 `main` 或当前的主分支 checkout 出一个新的 `feature/*` 或 `fix/*` 分支。
2. **代码风格**：本项目使用 ESLint 和 Prettier 进行代码格式化。提交前请确保没有 Lint 错误。
3. **Commit 规范**：请遵循 [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) 规范（如 `feat: add new API`, `fix: resolve join bug`）。

---

## 提交 PR 前的自检清单

- [ ] 是否在 `packages/types` 中同步更新了 TypeScript 类型？
- [ ] 是否通过了 `npm run check`？
- [ ] 如果修改了核心行为，是否在 `test` 或 `example` 目录中补充了验证示例？
- [ ] 如果是新增 API，是否在 `docs/` 目录中补充了对应的文档？

期待你的 Pull Request！