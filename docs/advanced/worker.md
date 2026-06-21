# Worker 模式

在浏览器环境中，JavaScript 运行在单线程上。当你的本地数据库中存有海量数据，且执行了极其复杂的查询（如多个大表的 `Join`，或缺乏索引的正则 `Like` 遍历）时，这些密集计算有可能会导致主线程卡顿，引发页面掉帧 (Jank)。

为了解决这个问题，WebDB 提供了 **Worker 模式**。

---

## 什么是 Worker 模式？

开启 Worker 模式后，WebDB 会自动在后台孵化出一个 Web Worker 线程池 (Worker Pool)。
所有的数据库查询、过滤、Join 联表等重度计算任务，都会被打包发送给后台 Worker 去执行。主线程只负责接收最终的查询结果，从而**彻底避免主线程阻塞，保证前端 UI 的丝滑流畅**。

---

## 如何开启 Worker 模式

Worker 模式是作为一个“构建期特性”存在的。它依赖于特殊的构建插件（如 `@dswda/compiler-plugin/worker`）来转换 worker 的引入路径。

*(注：当前 Worker 模式的具体接入方式强依赖于你的构建工具链（Vite / Rollup / Webpack）。)*

一般在 WebDB 的底层配置中，只要通过 `WorkerPool` 分发任务，且浏览器支持 `Worker` 接口，它就会生效。

```typescript
// 核心调度层内部逻辑示例 (你不需要手动调用)
import { WorkerPool } from '@dswda/shared';

if (WorkerPool.isSupport()) {
  // 分发到 Worker 线程执行
  WorkerPool.dispatch(action, params);
}
```

---

## 注意与限制事项

1. **环境限制：** Worker 模式强依赖浏览器对 Web Worker API 的支持。如果在极老旧浏览器或某些受限的 WebView 环境中运行，WebDB 会自动降级为主线程执行。
2. **通信开销：** 主线程和 Worker 之间的数据传递是通过结构化克隆 (Structured Clone) 完成的。如果你查询了一次性返回几万条记录的超大结果集，跨线程的数据拷贝开销可能会抵消掉 Worker 带来的性能优势。**建议配合 `limit` 分页使用。**
3. **DOM 隔离：** Worker 线程中是没有 `window` 和 `document` 对象的。因此，如果你编写了自定义的中间件或 Store，请确保它们没有直接操作 DOM。