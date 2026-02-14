# Type Optimization Progress

## 背景

本文档用于记录 `webdb/dswda` 当前 TypeScript 类型收口工作的阶段进度、已经完成的范围、下一阶段的优化方向，以及后续建议的提交节奏。

这轮优化的目标不是机械删除 `any`，而是收紧真实的类型边界，尤其是：

- 浏览器端存储后端的输入输出边界
- 查询链路中的中间结果结构
- SQL/parser/compiler 相关动态入口的局部建模
- `core -> store -> result` 的公共合同稳定性

## 当前阶段

- 已完成阶段：源码层明显类型宽口排查与主链路首轮收口
- 当前状态：正式进入收尾后的第二阶段
- 第二阶段目标：统一查询链内部数据模型，而不是继续做表层 grep 清理

## 已完成范围

本轮已经完成的主要模块包括：

- `packages/core`
- `plugins/chain`
- `packages/types`
- `packages/localdb`
- `middles/*`
- `packages/shared`
- `packages/collection` 的辅助结构与 join 主链
- `compiler/parser`
- `compiler/pffe`

已确认的状态：

- `packages/*/src`
- `middles/*/src`
- `plugins/*/src`
- `compiler/*/src`
- `compiler-plugin/*/src`

上述非生成产物源码目录中，已经没有明显的 `any` / `Function` / `as any` 类型宽口残留。剩余命中主要是：

- 业务字面量，例如 `'any'`
- 运行时判断，例如 `'[object Function]'`
- PEG/AST 节点名
- Worker 代码生成中的 `new Function(...)`

## 阶段判断

如果按“清理源码中明显不合理的宽口”这个目标来看，当前已经进入收尾阶段。

如果按“把整个项目的类型模型长期稳定下来”这个目标来看，还需要继续推进以下深水区工作：

- 查询结果结构统一
- `collection` 与 `localdb` 合同对齐
- `types` 与 `core manager` 的泛型回推
- SQL/parser 输出对象与查询合同桥接

## 下一阶段主方向

当前最合理的方向不是继续扫 `any`，而是优先统一 `collection + localdb` 的查询链中间结果模型。

原因：

- 上层 `types` 和 `core` 已经比之前干净很多
- 仍然偏松的主要是查询内部结构，尤其是：
  - `CursorResult`
  - `CursorValue`
  - `TempTable.result`
  - join/where 过程中的中间结果
- 如果不先统一这些结构，继续推上层泛型容易变成“上层精细、下层模糊”

## 推荐执行顺序

### 第一批

目标：统一 `collection` 的底层查询记录模型

重点文件：

- `packages/collection/src/definition/store.ts`
- `packages/collection/src/operation/TempTable.ts`
- `packages/collection/src/operation/index.ts`
- `packages/collection/src/operation/select.ts`

主要动作：

- 理顺 `CursorRecord`、`CursorRecordList`、`CursorValue`、`CursorResult`
- 尽量把 `Array<object>` 收敛成记录数组
- 让 `TempTable.result` 与查询结果结构保持一致

### 第二批

目标：对齐 `collection` 和 `localdb` 在 where/join 链路中的中间结构

重点文件：

- `packages/collection/src/operation/join/index.ts`
- `packages/collection/src/operation/where/*`
- `packages/localdb/src/operation/join/*`
- `packages/localdb/src/operation/where/*`

主要动作：

- 对齐 `CustomCursor`、`cursorValue`、`violatingValue` 的语义
- 收紧 join/where 中的局部结果模型
- 保持 left/right join 语义不变

### 第三批

目标：把统一后的底层结果模型回推到 `types + core`

重点文件：

- `packages/types/src/db/index.ts`
- `packages/types/src/db/storeDefine.ts`
- `packages/core/src/manager.ts`

主要动作：

- 让 `QueryResult<R>` 更贴近真实查询链
- 减少 `core manager` 中因下游不稳定而被迫保留的宽泛泛型兜底

## 验证策略

每一批都维持同样的验证纪律：

- `npm run check`
- `npm test`

如果查询语义修改范围增大，再补最小必要测试，优先覆盖：

- 单表查询
- where 条件过滤
- join 场景
- update/delete 条件分支

## 当前建议

从现在开始，优化重点切换为：

- 先夯实查询链内部数据模型
- 再回推公共合同与泛型传播

也就是：

- 先统一 `collection/localdb`
- 再继续收紧 `types/core`
- 最后再做 `compiler/sql` 的进一步结构化提升
