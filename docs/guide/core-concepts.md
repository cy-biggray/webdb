# 核心概念

要熟练使用甚至扩展 WebDB，理解它的内部运转机制是非常有帮助的。

WebDB 并不是一个简单的工具函数集合，它是一个具备**调度、中间件流转、多态引擎**的微型架构。

---

## 宏观运行链路

当你在业务代码中调用一句简单的 `db.select(...)` 时，背后其实经历了一个完整的生命周期：

```text
业务代码: db.select({ from: 'users' })
      │
      ▼
1. 【API 管理层】参数规范化 (Normalize)
      │
      ▼
2. 【核心调度层】executeDb() 派发请求
      │
      ▼
3. 【中间件层】Request Middleware (如：SQL解析拦截)
      │
      ▼
4. 【锁机制】ReadWriteLock (读写锁，保证并发安全)
      │
      ▼
5. 【执行层】Active Store (IndexedDB / LocalDB) 或 Worker Pool
      │
      ▼
6. 【中间件层】Response Middleware (如：日志记录、数据解密)
      │
      ▼
7. 【返回结果】统一包装为 ResultData
```

---

## 核心实体解析

### 1. App (应用实例)
通过 `createDB()` 创建。它是整个 WebDB 的上下文容器，负责管理全局配置、存储已注册的 Store（存储引擎）和 Middleware（中间件）。

### 2. API Manager (`db` 对象)
通过 `app.start()` 产生。它是暴露给开发者的**门面 (Facade)**。你所有的 CRUD 操作（`initDB`, `select`, `insert`, `sql` 等）都是直接调用它。
它的职责是拦截你的参数，进行格式化（Normalize），然后丢给底层的 Store 去执行。

### 3. Store (存储引擎)
真正干活的苦力。WebDB 设计了一个名为 `AbstractDB` 的接口契约。
- `@dswda/collection` 实现了这个契约，封装了 IndexedDB 的游标和事务。
- `@dswda/localdb` 也实现了这个契约，封装了 Web Storage 的 JSON 读写。
在同一时刻，有且只有一个 Store 处于 **Active (激活)** 状态。

### 4. Middleware (中间件)
采用了类似洋葱模型的设计。它允许你在请求抵达 Store **之前**，或者结果返回给 API Manager **之后**，强行介入并修改数据。
最典型的例子就是 SQL 解析器：它作为一个 Request 中间件，拦截了 `db.sql()` 传进来的字符串，把它转换成对象后，再放行给 Store。

---

## 模块边界 (Packages)

作为一个 Monorepo，WebDB 源码被清晰地划分在了不同的目录中。了解这些边界有助于你在排查问题或贡献代码时快速定位：

- **`packages/dswda`**: 对外的主包入口。
- **`packages/core`**: 核心调度层。它**绝对不包含**任何 IndexedDB 或 localStorage 的特有 API，它只负责调度。
- **`packages/collection`**: 纯粹的 IndexedDB 引擎实现。
- **`packages/localdb`**: 纯粹的 Web Storage 引擎实现。
- **`packages/types`**: 定义了跨包通信的 TypeScript 接口（如 `AbstractDB`, `QueryOptions`）。
- **`middles/*`**: 官方提供的独立中间件包。