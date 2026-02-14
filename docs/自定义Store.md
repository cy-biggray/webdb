# 自定义 Store

如果内置的 `indexeddb` 和 `localdb` 不满足需求，你可以注册自己的 store。

## 使用步骤

1. 实现一个符合 `AbstractDB` 合同的 store
2. 使用 `app.useStore(store)` 注册
3. 使用 `app.setStore(store.name)` 激活
4. 调用 `appStart(app)` 获取最终 API

## 示例流程

```ts
const app = createDB();
app.useStore(customStore);
app.setStore(customStore.name);
const db = appStart(app);
```

## 自定义 store 需要提供的核心能力

- `createDB()`
- `initDB()`
- `select()`
- `insert()`
- `update()`
- `del()`
- `createTable()`
- `alterTable()`
- `dropTable()`
- `supportMethods()`
- `existMethod()`
- `isSupportMethod()`

## 说明

`packages/types` 中定义了公共类型和抽象合同。开发自定义 store 时，优先以这里的类型与抽象类为准。
