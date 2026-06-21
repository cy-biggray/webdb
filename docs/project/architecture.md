# 架构设计 (Architecture)

WebDB 是一个高度模块化的项目，采用了 `pnpm workspace` 进行 Monorepo (单体多包) 管理。

了解它的内部结构有助于你更好地参与开源贡献。

---

## 目录结构与职责

整个仓库按功能职责被划分成了以下几个核心域：

```text
webdb/
├── packages/              # 核心包
│   ├── dswda/             # 暴露给用户的最终主包入口 (门面)
│   ├── core/              # 核心调度层 (App, Manager, Lock)
│   ├── collection/        # IndexedDB 底层引擎实现
│   ├── localdb/           # Web Storage 底层引擎实现
│   ├── shared/            # 工具库、Worker 池、公共函数
│   └── types/             # TypeScript 类型契约 (非常重要，定义了模块边界)
│
├── middles/               # 中间件生态
│   ├── middle-parse-sql/  # SQL 解析器中间件
│   └── middle-transform-sql/ # (WIP) SQL 反向生成中间件
│
├── plugins/               # 插件生态
│   └── chain/             # 链式 API 插件实现
│
├── compiler/              # 编译与构建相关
│   ├── parser/            # 基于 Peggy 的 SQL 语法解析器内核
│   ├── pffe/              # 编译工具
│   └── service-utils/     # 发布与构建辅助
│
└── compiler-plugin/       # Rollup 构建插件
    └── worker/            # 处理 Web Worker 代码内联的插件
```

---

## 核心设计原则

1. **绝对的引擎隔离**
   `packages/core` 作为大脑，它**绝对不知道**什么是 IndexedDB，什么是 localStorage。它只认识定义在 `packages/types` 中的 `AbstractDB` 接口。这使得我们随时可以拔插底层的存储引擎。
2. **中间件洋葱模型**
   数据的流入和流出，必须经过中间件的层层过滤。这种设计极大地增强了系统的扩展性，像 SQL 解析这种复杂的功能，仅仅通过挂载一个请求中间件就完美融入了系统。
3. **不可变数据与标准化参数**
   所有的输入参数在进入执行阶段前，都会被 `core` 中的 `help.ts` 进行规范化 (Normalize)，确保底层 Store 接收到的参数格式永远是可预期的。