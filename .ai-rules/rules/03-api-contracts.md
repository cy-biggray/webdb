# API 合同规则

## 目的
本规则描述 `webdb/dswda` 的长期 API 合同。除非用户明确要求破坏性变更，否则 AI 助手必须保持这些合同稳定。

## APP 合同
- `createDB()` 返回一个 `APP`。
- `app.start()` 注册 middleware，选择 active store，并返回统一 API manager。
- `config.builtInStore` 启用时注册内置 store。
- 默认 active store 是 `indexeddb`。
- `app.useStore(store)` 用于注册自定义 store。
- `app.addMiddle(middle)` 用于注册中间件。
- `app.setStore(storeName)` 用于切换 store 类型。

## Store 合同
每个 store 后端必须实现 `AbstractDB` 要求的能力：

```text
name
accept
delDB()
createDB()
initDB()
select()
insert()
update()
del()
createTable()
alterTable()
dropTable()
suppoerMethods()
existMethod()
isSupportMethod()
```

可选能力包括：

```text
sql()
useSize()
residueSize()
storeNames()
version()
switchOrigin()
currentStoreName
```

## 公共 API
- `createDB(options)` 和 `initDB(options)` 创建或打开数据库。
- `createTable(table, version?)` 创建表。
- `dropTable(tableName, version?)` 删除表。
- `alterTable(table, version?)` 修改表结构。
- `select(options | string)` 查询数据。
- `insert(options)` 插入数据。
- `update(options)` 更新数据。
- `del(options)` 删除数据。
- `sql(sqlString)` 只有在 SQL middleware/parser 正确接入时才能完成 SQL 到实际操作的转换。
- `get(name)` 是 `select({ from: name })` 的便捷封装。
- `set(name, value)` 是 `insert({ into: name, values: [value] })` 的便捷封装。

## 结果合同
- 后端操作应返回 `resultCB` 和 `resultFactory` 产生的项目结果结构。
- DDL、DQL、DML 默认结果不同，不要混用。
- 成功路径不要随意返回原生浏览器事件，除非现有行为已经如此。
- 错误路径应保留足够上下文，方便定位失败原因。

## 参数规范化
- core API 在分发到 active store 前应先 normalize 用户参数。
- normalize 失败时应 reject，而不是继续向后端分发畸形参数。
- 参数 normalize 属于 core 职责，不应分散到各个 store 后端。
- chain 类可以调用 normalize 来实现 `view()` 和 `end()`。

## 示例
如果新增 `renameTable` 能力，需要同步：

```text
1. packages/types 类型合同
2. packages/core API manager
3. packages/collection 后端实现
4. packages/localdb 后端实现
5. suppoerMethods/existMethod/isSupportMethod
6. chain 或 middleware 支持，如有需要
```

## 验证
- 全局搜索新增或修改的方法名。
- 检查 `packages/core`、`packages/types`、`packages/collection`、`packages/localdb`。
- 确认支持该能力的后端在 `suppoerMethods()` 中声明。
