# WebDB 项目架构规则

## 目的
本规则用于让 AI 编程助手长期理解 `webdb` 仓库的项目定位、模块边界和运行链路。任何代码修改、代码审查、架构解释、功能扩展都必须先遵守本规则。

## 项目定位
- 对外产品名是 `dswda`。
- 项目目标是提供浏览器端数据存储解决方案。
- 项目用统一 API 管理多种存储后端，当前主要包括 IndexedDB 和 localStorage/sessionStorage。
- 项目支持对象式 CRUD、SQL 中间件、自定义 store、中间件、插件、worker 执行和链式 API。

## 工作区结构
- `packages/dswda` 是对外主包入口，负责导出 `@dswda/core`，并提供 chain 入口。
- `packages/core` 是核心调度层，负责 APP 创建、store 注册、middleware 组合、锁、worker 分发和统一 API manager。
- `packages/collection` 是 IndexedDB 后端实现。
- `packages/localdb` 是基于 Web Storage 模拟数据库的后端实现。
- `packages/shared` 提供公共工具、配置、结果工厂、middleware 工具、worker pool、store 注册器和通用数据处理函数。
- `packages/types` 定义公共类型、内部类型和抽象 store 合同。
- `middles/*` 是中间件包，例如 SQL 解析、SQL 反向转换、日志、加密、解密。
- `plugins/chain` 提供链式 API。
- `compiler/parser` 提供 SQL parser 包。
- `compiler/pffe` 提供 Peggy grammar/import 编译工具。
- `compiler/service-utils` 提供构建和发布辅助能力。
- `compiler-plugin/worker` 提供 Rollup worker 转换插件。
- `scripts/*` 是仓库级构建、发布、清理、安装、打包脚本。

## 核心运行链路
应用创建链路：

```text
createDB()
  -> createAPP()
  -> 注册内置 store
  -> app.start()
  -> 组合 middleware
  -> 选择 active store
  -> 创建统一 API manager
```

请求执行链路：

```text
db.select / insert / update / del / sql
  -> 参数 normalize
  -> executeDb()
  -> request middleware
  -> ReadWriteLock
  -> active store 或 WorkerPool
  -> response middleware
  -> ResultData
```

## 模块边界
- `packages/core` 不应包含 IndexedDB 细节。
- `packages/core` 不应包含 localStorage/sessionStorage 细节。
- 后端专有行为必须放在对应 store 包中。
- 所有 store 后端必须遵守 `packages/types/src/implement/index.ts` 中的抽象合同。
- 修改公共 API 时，必须同步检查 `packages/types`。
- 修改查询语义时，必须同时评估 `packages/collection` 和 `packages/localdb` 是否都需要调整。
- 修改链式 API 时，优先检查 `plugins/chain/src`，不要把链式语法写进 core。

## 示例
如果修改 `select` 入参校验，优先查看：

```text
packages/core/src/help.ts
packages/core/src/manager.ts
packages/types/src/db/select.ts
```

如果修改 IndexedDB 游标查询，优先查看：

```text
packages/collection/src/operation
packages/collection/src/defination
```

如果修改链式调用，例如 `select.from(...).where(...).end()`，优先查看：

```text
plugins/chain/src
```

## 验证
- 类型或公共 API 变化后，运行 `npm run check`。
- 构建配置或包入口变化后，运行目标包构建。
- 查询语义变化后，尽量同时验证 IndexedDB 和 localdb。
