# 存储引擎 (Store Engines)

WebDB 的核心优势在于“统一 API 管理多种存储”。默认情况下，WebDB 提供了两个官方内置引擎。

---

## 1. IndexedDB 引擎 (`collection`)

这是 WebDB 的**默认激活引擎**，也是现代 Web 应用进行本地存储的**最佳选择**。

### 特点
- **大容量**：通常可以存储数百 MB 甚至 GB 级别的数据（取决于浏览器配额）。
- **异步与非阻塞**：原生 API 就是异步的，适合存储结构化数据。
- **支持索引**：WebDB 会利用你建表时声明的 `fields`，在底层生成 IDBKeyRange 来加速查询。

### 限制
- **需要版本管理**：当你需要修改表结构（新增表、增加字段索引）时，必须通过修改 `initDB` 中的 `version` 字段来触发 IndexedDB 的 `onupgradeneeded` 生命周期。
- **隐私模式限制**：在某些浏览器的无痕/隐私模式下，IndexedDB 可能会被完全禁用。

---

## 2. Web Storage 引擎 (`localdb`)

这是一个基于 `localStorage` / `sessionStorage` 模拟出来的微型数据库引擎。它作为轻量级场景或降级方案存在。

### 特点
- **极度轻量**：没有复杂的版本升级概念。
- **同步 IO**：底层是同步的（但 WebDB 为了保持 API 统一，仍将其包装为了 Promise 异步返回）。
- **实现原理**：它将整个 Database 序列化为一个巨大的 JSON 字符串存入 localStorage 中。在查询时，把它 Parse 出来进行内存遍历过滤。

### 限制
- **容量极小**：localStorage 通常只有 5MB 的硬性上限。一旦超限会直接抛出 QuotaExceededError 异常。
- **性能瓶颈**：因为需要对整个大 JSON 进行 `JSON.parse` 和 `JSON.stringify`，数据量超过几千条时会引发主线程卡顿。
- **不支持原生索引**：所有的 `where` 查询在底层都是暴力的数组遍历。

---

## 如何在引擎间切换？

默认情况下，`appStart(app)` 激活的是 `indexeddb` 引擎。

如果你的业务场景非常轻量，或者你想在 IndexedDB 不可用的环境中进行降级，你可以在运行时动态切换引擎：

```typescript
import { createDB, appStart } from 'dswda';

const app = createDB();
const db = appStart(app);

// 强制切换到 Web Storage 引擎
db.switchOrigin('localdb');

// 后续所有的 CRUD 都会走 localdb
await db.insert({ ... });
```

> **注意：** 引擎之间的数据是**物理隔离**的。你在 `indexeddb` 里存的数据，切换到 `localdb` 后是查不到的。

---

## 自定义引擎

如果这两种引擎都不能满足你的需求（比如你想写一个基于 WebSQL 的引擎，或者基于内存变量的临时引擎），你可以阅读 [自定义 Store 指南](../advanced/custom-store.md)，了解如何编写并接入你自己的存储引擎。