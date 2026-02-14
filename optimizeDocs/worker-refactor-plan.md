# Worker 重构方案

## 背景

当前 `webdb/dswda` 的 `worker` 路径已经暴露出明显的运行时边界问题：

- `packages/core` 通过全局 `workerPool` 选择执行源。
- `packages/shared/src/workpool.ts` 直接把 `worker` 绑定到 `@dswda/collection`。
- `worker` 生命周期没有和 `APP` 实例绑定。
- 多个 `APP` 实例共享运行时状态，后续会影响 store 隔离、测试隔离和 worker 隔离。

当前问题不适合继续通过局部补丁解决，需要做一轮有边界的子系统重构。

## 目标

本轮重构不追求一次性改完所有 worker 相关问题，而是先完成最关键的运行时收敛：

1. 把 `workerPool` 从全局单例改为 `app` 级 runtime 资源。
2. 把 `core` 的 active store / lock / worker 执行源从模块级状态改为 `app` 级状态。
3. 保持现有 public API 尽量不变。
4. 先不改 SQL、join、where、DDL 实现细节。
5. 先不大改 `compiler-plugin/worker` 和 worker 协议，只为后续阶段做铺垫。

## 当前架构问题

### 1. 运行时状态是模块级单例

当前以下状态都不是 `APP` 私有：

- `packages/core/src/index.ts` 中的 active store / lock
- `packages/shared/src/workpool.ts` 中的 `workerPool`
- `packages/collection/src/dataManager.ts` 中的 `DataManager`
- `packages/localdb/src/manager.ts` 中的 `DBManager`

其中最先要处理的是 `core + workerPool`，因为它已经直接影响多实例隔离。

### 2. worker 不是执行层，而是 collection 的特殊分支

当前 `WorkerPool` 直接：

```ts
import MethodWorker from 'webworker::@dswda/collection';
```

这意味着：

- worker 模式天然偏向 `collection`
- `switchOrigin()` 的抽象并没有真正延伸到 worker
- 后续要支持其他 store 或自定义 store 时会很难扩展

### 3. worker 生命周期和 APP 生命周期脱节

当前 `app.config.model = 'worker'` 后，`core/manager.ts` 会直接初始化全局 worker 资源。

这会导致：

- 多个 app 之间共享 worker 资源
- 单元测试中不同 app 的状态互相污染
- 无法优雅销毁或重建单个 app 的 worker 执行环境

## 重构范围

### 第一阶段：runtime 收敛

目标：

- 引入 `app` 级 runtime context
- 将 active store / lock / worker pool 收敛到 runtime context
- `core` 执行链只从 `app._runtime` 取运行时状态

涉及文件：

- `packages/core/src/constructor.ts`
- `packages/core/src/index.ts`
- `packages/core/src/manager.ts`
- `packages/shared/src/workpool.ts`
- 新增 `packages/core/src/runtime.ts`
- 补充 `test/core.test.ts`

这一阶段不改：

- `worker.ejs`
- `compiler-plugin/worker`
- worker 消息协议

### 第二阶段：worker 执行层抽象

目标：

- 让 worker 成为执行通道，而不是固定绑定 `collection`
- 为协议增加明确结构：

```ts
{
  id, store, method, args;
}
{
  id, ok, result, error;
}
```

涉及文件：

- `packages/shared/src/workpool.ts`
- `packages/core/src/index.ts`
- `worker.ejs`

### 第三阶段：构建链路收敛

目标：

- 收敛 `compiler-plugin/worker` 的字符串拼接行为
- 降低对 Blob URL 和源码替换细节的耦合
- 为 source map、cache、错误定位留出空间

涉及文件：

- `compiler-plugin/worker/src/index.js`
- `worker.ejs`
- 相关 build config / worker artifact

## 第一阶段实施方案

### 方案核心

新增 `AppRuntime`，每个 `APP` 拥有自己的 runtime：

- `activeStore`
- `lock`
- `workerPool`

执行链调整为：

```text
createAPP()
  -> create AppRuntime
  -> appStart()
  -> 选择 active store
  -> 如 model=worker，则初始化 app.runtime.workerPool
  -> executeDb() 只读取 app.runtime
```

### 兼容策略

为避免一下子打穿外部调用：

- 继续保留旧的兼容导出
- 但内部主链不再依赖模块级单例状态
- 旧兼容导出只作为桥接层，不再作为真实运行时来源

## 验证

第一阶段至少验证：

```bash
npm run check
npx vitest run test/core.test.ts
npx vitest run test/localdb.test.ts test/collection.test.ts
```

建议增加的关键回归：

- 两个 `APP` 同时启动后互不污染 active store
- 一个 `APP` 切换 store 不影响另一个 `APP`
- worker 模式初始化后 runtime 资源挂在当前 `APP` 上，而不是全局单例

## commit 拆分建议

### 如果只做第一阶段

建议拆成 2 到 3 个 commit：

1. `docs: 新增 worker 重构方案`
2. `refactor(core): 收敛 app 级 runtime`
3. `test(core): 补多实例 runtime 隔离回归`

### 如果完整做完 worker 子系统

建议总共 5 到 7 个 commit：

1. 文档
2. runtime 收敛
3. runtime 隔离测试
4. worker 协议抽象
5. worker 执行层接线
6. compiler plugin 收敛
7. browser / worker 回归补强

## 改动量评估

### 第一阶段

- 改动量：中等
- 风险：中等
- 影响面：`core` 和 `shared` 为主
- 预期收益：高

### 全量 worker 重构

- 改动量：中到偏大
- 风险：偏高
- 影响面：`core`、`shared`、`worker.ejs`、`compiler-plugin/worker`
- 预期收益：高

## 结论

当前最合理的路线不是“继续小修当前 worker 实现”，而是：

1. 先做 runtime 收敛
2. 再做 worker 执行层抽象
3. 最后再收敛构建链路

第一阶段可以立即开始，并且适合作为当前这轮工作的下一步。
