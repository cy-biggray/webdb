# TypeScript 与 JavaScript 编码规范

## 目的
本规则补充 TypeScript、JavaScript、命名、错误处理和代码组织规范。

## TypeScript 规则
- 优先使用显式类型、已有类型和泛型约束。
- 公共 API 类型必须定义在 `packages/types` 或对应包的公共类型出口。
- 不要为了省事把公共类型改成 `any`。
- 对象式查询、where、join、insert、update、delete 等类型必须和 `packages/types/src/db` 保持一致。
- 类型守卫函数应返回明确的 type predicate。
- 函数重载应保持调用方语义清晰。
- 避免把运行时校验完全寄托给 TypeScript 类型，用户输入仍应 normalize。

## JavaScript 规则
- 构建脚本、发布脚本和 compiler-plugin 中的 JS 文件保持现有 CommonJS 风格。
- 不在 CommonJS 文件中随意混入 ESM import/export。
- 脚本中的文件系统操作应清晰、可读、可回滚。
- 构建脚本错误信息要能定位到目标包或目标文件。

## 命名规则
- 保持现有拼写和公共 API，即使存在历史拼写如 `suppoerMethods`，不要擅自改名。
- 新增内部函数使用能表达行为的动词短语。
- 新增类型使用 PascalCase。
- 新增 enum 值应和现有风格一致。
- 公共字段名变更必须评估 README、types、chain、SQL parser 的影响。

## 错误处理
- 不要吞掉关键错误。
- 后端操作失败应尽量通过项目结果结构或 rejected promise 暴露。
- 浏览器 API 错误应保留原始 event 或 message。
- SQL parser 失败应区分语法错误和不支持的语法。

## 示例
推荐：

```ts
function isOrderType(orderType: OrderType): orderType is OrderType.ASC | OrderType.DESC {
  return orderType === OrderType.ASC || orderType === OrderType.DESC;
}
```

避免：

```ts
function normalize(input: any): any {
  return input;
}
```

## 验证
- 运行 `npm run check`。
- 检查公共类型是否从正确入口导出。
- 检查新增 JS 脚本在当前 Node 版本下可执行。
