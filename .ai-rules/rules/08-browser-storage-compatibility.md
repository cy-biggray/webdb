# 浏览器存储兼容规则

## 目的
本规则约束 IndexedDB、Web Storage、Worker、浏览器 API 和兼容性相关修改。

## IndexedDB 兼容
- IndexedDB 结构变更只能在 upgrade 流程中进行。
- 创建、删除、修改 object store 或 index 必须考虑版本升级。
- 事务模式必须匹配操作类型：查询使用 readonly，写入使用 readwrite。
- 游标遍历是异步事件模型，不能当同步数组处理。
- `IDBKeyRange` 只适用于可索引、可比较的条件。
- 浏览器 IndexedDB 错误应保留 event 和 message。

## Web Storage 兼容
- localStorage/sessionStorage 容量有限，写入可能抛异常。
- Web Storage 只能存字符串，复杂结构必须 JSON 序列化。
- localdb 的数据结构可能被用户或浏览器扩展篡改，读取时要处理异常。
- 不要把 IndexedDB 的事务、index、objectStore API 带入 localdb。

## Worker 兼容
- Worker 模式依赖构建插件处理 `webworker::` import。
- 运行前要判断当前环境是否支持 Worker。
- Worker 中可用 API 和主线程不同，不能随意依赖 DOM。
- 修改 worker 打包逻辑时必须检查 `compiler-plugin/worker` 和 `packages/shared/src/workpool.ts`。

## Storage Estimate
- `navigator.storage.estimate()` 不是所有浏览器都支持。
- 使用前必须有 feature detection。
- 不支持时应返回清晰错误，而不是抛出不可读异常。

## 示例
IndexedDB 新增索引时：

```text
1. 增加 table field/index 描述
2. 通过版本升级进入 onupgradeneeded
3. 在 object store 上创建 index
4. 检查查询是否使用该 index
5. 验证旧版本升级路径
```

localdb 修改存储结构时：

```text
1. 读取旧 JSON 结构
2. 校验 version
3. 迁移或重建 tables
4. flush 回 storage
5. 处理 JSON parse 失败
```

## 验证
- 检查浏览器 API 是否有 feature detection。
- 检查 IndexedDB 结构变更是否只在 upgrade 中发生。
- 检查 localdb 是否能处理异常 JSON 或缺失字段。
- 检查 worker 构建是否还能生成可执行代码。
