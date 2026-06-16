# AGENTS

> 此文件由 ai-rule 自动生成，请勿手动编辑。
> 源文件位于 .ai-rules/ 目录。

---

# WebDB 项目架构规则

## 目的
本规则用于让 AI 编程助手长期理解 `webdb` 仓库的项目定位、模块边界和运行链路。任何代码修改、代码审查、架构解释、功能扩展都必须先遵守本规则。

## 项目定位
- 对外产品名是 `dswda`。
- 项目目标是提供浏览器端数据存储解决方案。
- 项目用统一 API 管理多种存储后端，当前主要包括 IndexedDB 和 localStorage/sessionStorage。
- 项目支持对象式 CRUD、SQL 中间件、自定义 store、中间件、插件、worker 执行和链式 API。

## 工作区结构
- `packages/dswda` 是对外主包入口，负责导出 `@dswda/core`，并提供 chain 入口。
- `packages/core` 是核心调度层，负责 APP 创建、store 注册、middleware 组合、锁、worker 分发和统一 API manager。
- `packages/collection` 是 IndexedDB 后端实现。
- `packages/localdb` 是基于 Web Storage 模拟数据库的后端实现。
- `packages/shared` 提供公共工具、配置、结果工厂、middleware 工具、worker pool、store 注册器和通用数据处理函数。
- `packages/types` 定义公共类型、内部类型和抽象 store 合同。
- `middles/*` 是中间件包，例如 SQL 解析、SQL 反向转换、日志、加密、解密。
- `plugins/chain` 提供链式 API。
- `compiler/parser` 提供 SQL parser 包。
- `compiler/pffe` 提供 Peggy grammar/import 编译工具。
- `compiler/service-utils` 提供构建和发布辅助能力。
- `compiler-plugin/worker` 提供 Rollup worker 转换插件。
- `scripts/*` 是仓库级构建、发布、清理、安装、打包脚本。

## 核心运行链路
应用创建链路：

```text
createDB()
  -> createAPP()
  -> 注册内置 store
  -> app.start()
  -> 组合 middleware
  -> 选择 active store
  -> 创建统一 API manager
```

请求执行链路：

```text
db.select / insert / update / del / sql
  -> 参数 normalize
  -> executeDb()
  -> request middleware
  -> ReadWriteLock
  -> active store 或 WorkerPool
  -> response middleware
  -> ResultData
```

## 模块边界
- `packages/core` 不应包含 IndexedDB 细节。
- `packages/core` 不应包含 localStorage/sessionStorage 细节。
- 后端专有行为必须放在对应 store 包中。
- 所有 store 后端必须遵守 `packages/types/src/implement/index.ts` 中的抽象合同。
- 修改公共 API 时，必须同步检查 `packages/types`。
- 修改查询语义时，必须同时评估 `packages/collection` 和 `packages/localdb` 是否都需要调整。
- 修改链式 API 时，优先检查 `plugins/chain/src`，不要把链式语法写进 core。

## 示例
如果修改 `select` 入参校验，优先查看：

```text
packages/core/src/help.ts
packages/core/src/manager.ts
packages/types/src/db/select.ts
```

如果修改 IndexedDB 游标查询，优先查看：

```text
packages/collection/src/operation
packages/collection/src/defination
```

如果修改链式调用，例如 `select.from(...).where(...).end()`，优先查看：

```text
plugins/chain/src
```

## 验证
- 类型或公共 API 变化后，运行 `npm run check`。
- 构建配置或包入口变化后，运行目标包构建。
- 查询语义变化后，尽量同时验证 IndexedDB 和 localdb。


---

# 通用工程规则

## 目的
本规则定义 AI 编程助手在本仓库中的通用工程行为。它既包含行业通用规范，也包含本仓库的协作约束。

## 基本原则
- 修改前先阅读相关代码，不凭空推断实现。
- 优先沿用项目已有模式、工具函数、类型和构建脚本。
- 保持修改范围小而明确。
- 不在一个任务里顺手重构无关模块。
- 不覆盖、不回滚用户已有修改。
- 看到 dirty worktree 时，默认认为那些修改是用户有意保留的工作。
- 不直接修改生成文件，例如 `dist`，除非用户明确要求生成或修复生成产物。
- 搜索文件或文本时优先使用 `rg` 或 `rg --files`。
- 避免引入不必要的新依赖。
- 避免把一次局部修复扩大成架构重写。

## TypeScript 和 JavaScript 基本要求
- 遵守项目当前 TypeScript 严格模式。
- 优先使用已有类型，不要用宽泛的 `any` 绕过类型系统。
- 如果必须使用 `any`，需要和周围代码风格一致，并限制作用域。
- 对外 API 的类型变化必须同步更新 `packages/types`。
- 不要随意改变包之间的导入方向。
- JS 构建脚本保持 CommonJS 风格，除非所在文件已经使用 ESM。
- TS 源码保持当前仓库的模块风格和导出风格。

## 代码风格
- 保持现有命名风格。
- 不新增无意义注释。
- 只在复杂流程、浏览器 API 限制、非直觉兼容逻辑处添加简短注释。
- 不做大规模格式化，除非用户明确要求。
- 生成文件、lockfile、依赖版本变更要谨慎处理。

## AI 规则生成文件
- `.ai-rules/` 是 AI 规则和技能的源目录。
- `AGENTS.md`、`CLAUDE.md`、`.cursor/rules/*`、`.trae/*`、`.windsurf/*`、`.kiro/*`、`.clinerules/*`、`.roo/*`、`.agents/*` 等是生成目标，不应手动维护。
- 需要更新工具配置时，运行 `npx ai-rule` 重新生成。

## 示例
推荐：

```text
修改 API dispatch 前，先读 packages/core/src/manager.ts。
修改 where 行为前，先读 packages/collection/src/operation/where/index.ts。
```

避免：

```text
为了修一个字段投影 bug，重写整个查询模块。
为了通过类型检查，把核心类型全部改成 any。
```

## 验证
- 优先运行最小必要验证。
- 类型变化运行 `npm run check`。
- 构建入口、exports、worker、parser 变化时运行目标构建。


---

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


---

# 存储与查询规则

## 目的
本规则用于约束存储后端、CRUD、where、join、字段投影、更新和删除条件等行为。

## IndexedDB 后端
- `packages/collection` 负责 IndexedDB 行为。
- 数据结构变化必须通过版本升级完成。
- `openDb(name, version, source)` 是初始化和结构变更的核心入口。
- `createTable`、`dropTable`、`alterTable` 在必要时必须同步内部结构数据库。
- 内部结构数据库用于记录 database/table 元信息。
- 事务通过 `packages/collection/src/defination` 下的 helper 创建。
- 游标查询逻辑位于 `packages/collection/src/operation`。

## LocalDB 后端
- `packages/localdb` 负责 Web Storage 行为。
- 一个 database 存储为一个 JSON 文档。
- localdb 模拟版本、表、行、游标遍历和结构变化。
- localdb 不能假设 IndexedDB API 存在。
- collection 查询语义变化时，必须检查 localdb 是否需要保持一致。

## 查询规则
- `select` 由参数 normalize、打开 store、where 过滤、join、字段投影和结果收集组成。
- `where` 应保持当前数组条件组语义。
- `or` 和 `and` 语义不能因为优化被破坏。
- IndexedDB index/range 优化只能用于能准确表示为 `IDBKeyRange` 的条件。
- `like`、`in` 等复杂条件通常需要游标过滤。
- 字段投影应在查询和 join 结果收集之后执行。

## Join 规则
- join 依赖临时表状态。
- 当前支持 inner/join、left、right、cross join 等语义。
- 字段重名时使用 `table.field` 方式消歧。
- `TempTable` 负责记录中间表名、字段、配置和当前结果。
- 修改 left/right join 时必须保护未匹配侧数据的现有语义。

## 高风险区域
- `WhereManager.compareConditionValues` 很容易写反比较方向，必须用示例验证。
- `createRange` 必须符合 IndexedDB `IDBKeyRange` 语义。
- cursor 更新必须保留原行对象结构，除非需求明确要求改变。
- 带 where 的删除不能误清空整张表。
- 字段 alias 修改必须检查 chain 和 SQL parser 的兼容性。

## 示例
新增一个 where 操作符时，应检查：

```text
1. packages/types 中的 where 类型
2. core normalize
3. collection range 创建
4. collection cursor 比较
5. localdb cursor 比较
6. SQL parser 映射，如 SQL 也支持该操作符
```

## 验证
- 验证单表 `select`。
- 验证多个 where 条件组。
- 验证相同 where 条件下的 update/delete。
- 如果修改 join，至少验证一个 join 场景。


---

# 构建与发布规则

## 目的
本规则描述本仓库的构建、打包、worker、类型生成和发布约束。

## 构建模型
- 仓库使用 pnpm workspace。
- 主构建脚本是 `scripts/build.js`。
- Rollup 配置从 `rollup.config.js` 编译/加载。
- 每个包的构建行为由 `package.json > buildOptions` 控制。
- 支持的输出格式包括 `esm-bundler`、`esm-bundler-prod`、`cjs`、`cjs-prod`、`global`、`global-prod`。
- 当 `buildOptions.types` 允许时，通过 API Extractor 生成和合并类型声明。
- 包入口文件通常由模板生成，除非 build options 禁用。

## Worker 构建
- worker 模式是构建链路的一部分。
- `packages/shared/src/workpool.ts` 使用 `webworker::@dswda/collection`。
- `compiler-plugin/worker` 负责转换 worker import 并内联 worker 代码。
- `packages/collection` 可根据 `buildOptions` 生成 worker artifact。

## 包边界
- 新增跨包 import 前，必须检查 package manifest 中的依赖关系。
- 公共导出变化必须同步检查入口文件、exports 和类型输出。
- 构建脚本应保持对 `packages`、`middles`、`plugins`、`compiler`、`compiler-plugin` 的通用性。

## 常用命令
按目标选择最小命令：

```bash
npm run check
npm run packages -- -m=packages --packages=dswda
npm run packages -- -m=packages --packages=core
npm run packages -- -m=middles
npm run packages -- -m=plugins
npm run parser
npm run pffe
npm run worker
```

## 发布规则
- 未经用户明确要求，不修改版本号。
- 未经用户明确要求，不发布包。
- 发布前必须检查 package version、exports、dist、types、依赖版本和 lockfile 影响。
- 不直接手写发布产物，除非用户明确要求修复生成内容。

## 示例
修改 `plugins/chain/src/index.ts` 后，优先运行目标插件构建：

```bash
npm run packages -- -m=plugins --plugins=chain
```

## 验证
- TypeScript 源码变化先运行 `npm run check`。
- 包入口或构建配置变化运行目标包构建。
- worker 相关变化运行 worker 构建链路。


---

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


---

# Lint、格式化与测试规则

## 目的
本规则约束 lint、format、测试和验证行为，避免无关格式化和低信号测试。

## Lint 规则
- 项目使用 ESLint 和 Prettier。
- 不要为了通过 lint 大面积格式化无关文件。
- 修改 TypeScript 源码后优先运行 `npm run check`。
- 修改 lint 配置前必须确认影响范围。
- 不要随意关闭 lint 规则；如果必须关闭，应限制到最小行或最小块。

## 格式化规则
- 保持文件现有格式风格。
- 不因为一个小改动触发全仓库格式化。
- 新增 Markdown rule/skill 使用清晰标题、短段落、示例和验证步骤。
- 生成文件由工具生成，不手动格式化。

## 测试规则
- 当前仓库测试覆盖有限，修改行为时应补充最小可验证样例。
- 查询相关改动至少覆盖单表查询和异常/边界场景。
- where 改动应覆盖命中、不命中、多个条件组。
- join 改动应覆盖字段重名和未匹配行。
- SQL 改动应覆盖 select、insert、update、delete 的最小示例。
- 构建脚本改动应至少运行目标包构建。

## 验证优先级
按风险从小到大选择：

```text
1. 相关单元或示例
2. npm run check
3. 目标包构建
4. 全量构建
```

## 示例
修改 `packages/collection/src/operation/where/index.ts` 后，至少验证：

```text
age = 18
age > 18
name like 'a'
where group A or where group B
```

修改 SQL parser 后，至少验证：

```sql
select id from users where age > 18
insert into users (name) values ('a')
update users set name = 'b' where id = 1
delete from users where id = 1
```

## 输出要求
- 最终回复用户时说明运行了哪些验证。
- 如果没有运行测试，必须说明原因。
- 如果验证失败，优先给出第一个可行动错误。


---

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


---

# Skills

# 添加或更新测试

## 目的
当用户要求补测试、修测试、增加示例验证，或代码改动需要测试保护时，使用本技能。

## 触发场景
- 用户要求“补测试”、“加用例”、“验证这个行为”。
- 修改了 query、where、join、SQL parser、store 后端、chain API。
- 修复 bug 后需要防止回归。

## 工作流程
1. 查找现有测试目录和示例：`test`、各包 `example`、parser `test`。
2. 确认仓库当前测试运行方式。
3. 根据改动选择最小测试层级：类型检查、单包示例、parser 用例、浏览器示例。
4. 编写能证明行为的最小用例。
5. 对 bug 修复，先写失败用例，再修复代码。
6. 运行相关验证。
7. 在最终回复中说明覆盖了什么场景。

## 测试场景建议
查询相关：

```text
单表全量查询
等值 where
范围 where
like/in
多个 where 条件组
字段投影和 alias
```

join 相关：

```text
inner join
left join 未匹配行
right join 未匹配行
字段重名
join + where
```

SQL 相关：

```text
select
insert
update
delete
where
join
limit/order
```

store 相关：

```text
initDB
createTable
dropTable
alterTable
insert/select/update/delete
useSize/residueSize feature detection
```

## 实现规则
- 测试应聚焦行为，不做无关快照。
- 测试数据要小而可读。
- 测试名称要说明业务场景。
- 如果当前仓库没有完整测试框架，优先补充可运行示例或最小验证脚本。

## 验证
- 运行对应测试命令。
- 至少运行 `npm run check`，如果改动涉及类型或 public API。
- 如果无法自动测试浏览器 API，说明需要人工浏览器验证的步骤。


# 分析 WebDB 架构

## 目的
当用户要求理解、解释、审查或记录 `webdb` 仓库架构时，使用本技能。

## 触发场景
- 用户要求分析项目架构。
- 用户询问模块之间的关系。
- 用户询问某个功能应该放在哪里实现。
- 用户要求写项目文档或架构说明。

## 工作流程
1. 阅读根目录 `package.json`、`pnpm-workspace.yaml`、`tsconfig.json`、`rollup.config.js`。
2. 识别 workspace 包、依赖关系和 `buildOptions`。
3. 先读对外入口：`packages/dswda/src/index.ts`、`packages/dswda/src/polymorphic.ts`、`packages/core/src/index.ts`。
4. 沿 core 链路阅读 `constructor.ts`、`manager.ts`、`builtInStore.ts`、middleware、lock、worker dispatch。
5. 阅读 `packages/collection/src` 和 `packages/localdb/src`。
6. 阅读各后端 `operation` 目录下的查询和写入逻辑。
7. 阅读 `middles/*/src` 下的中间件。
8. 阅读 `plugins/chain/src` 下的 chain 入口和 chain class。
9. 只有在构建、SQL parser、worker 相关问题中才深入 `compiler/*` 和 `compiler-plugin/*`。
10. 输出分层、职责、运行链路、扩展点和风险点。

## 输出结构
优先使用：

```text
概览
分层
运行链路
包职责
扩展点
风险点
建议下一步
```

## 示例
分析 `select` 时，应覆盖：

```text
core 参数 normalize -> active store dispatch -> collection/localdb select -> where manager -> join -> field projection
```

分析 SQL 时，应覆盖：

```text
middle-parse-sql -> @dswda/parser -> 对象式 query options -> core API dispatch
```

## 验证
- 输出前检查 worktree 是否已有修改。
- 如果读取的是已修改文件，要说明结论基于当前工作区状态。
- 如果 collection 和 localdb 行为不同，要明确指出差异。


# 构建与发布包

## 目的
当构建、验证、打包或准备发布本 workspace 的包时，使用本技能。

## 触发场景
- 用户要求构建某个包或所有包。
- 用户要求分析构建失败。
- 用户要求发布包。
- 用户修改了 exports、buildOptions、worker、parser 或公共类型。

## 工作流程
1. 查看 `git status --short`，识别无关本地修改。
2. 阅读目标包的 `package.json`。
3. 检查 `buildOptions` 中的 formats、types、worker、language、command、extra entry。
4. 必要时阅读 `scripts/build.js`、`scripts/build-package.js`、`scripts/utils.js`、`rollup.config.js`。
5. 优先运行最小相关验证。
6. TypeScript 修改运行 `npm run check`。
7. 目标包构建使用 `npm run packages -- -m=<module> --<module>=<package>`。
8. worker 修改运行 worker 构建链路。
9. parser 修改运行 parser 构建。
10. 检查生成产物只用于验证，不把生成产物作为主要编辑目标。

## 命令示例
构建主包：

```bash
npm run packages -- -m=packages --packages=dswda
```

构建 core：

```bash
npm run packages -- -m=packages --packages=core
```

构建 chain 插件：

```bash
npm run packages -- -m=plugins --plugins=chain
```

构建全部中间件：

```bash
npm run middles
```

构建 parser：

```bash
npm run parser
```

构建 worker 插件：

```bash
npm run worker
```

## 发布规则
- 未经用户明确要求，不发布。
- 未经用户明确要求，不改版本号。
- 发布前检查版本、exports、dist、类型声明和 lockfile 影响。
- 保留用户已有修改，不擅自清理 dirty files。

## 验证
- 记录运行过的命令和结果。
- 如果命令失败，提取第一个可行动错误并映射到源文件。


# 修改查询、Where 与 Join

## 目的
当修改查询行为、where 匹配、join、字段投影、按条件更新或按条件删除时，使用本技能。

## 触发场景
- 用户要求修复或新增 `select` 行为。
- 用户提到 `where`、`join`、`left join`、`right join`、`cross join`、`like`、`in`、range 查询。
- 用户要求修改查询结果字段、alias 或字段冲突处理。
- 用户要求修复 update/delete 的条件匹配。

## 工作流程
1. 查看 `git status --short`，确认是否有用户已有修改。
2. 阅读 `packages/core/src/help.ts`，确认参数 normalize 行为。
3. 阅读 `packages/collection/src/operation/index.ts`。
4. 阅读 `packages/collection/src/operation/select.ts`。
5. 阅读 `packages/collection/src/operation/where/index.ts` 和 `where/help.ts`。
6. 阅读 `packages/collection/src/operation/join/index.ts`。
7. 阅读 `packages/collection/src/operation/datascraps.ts`，确认字段投影。
8. 检查 `packages/localdb/src/operation` 下的对应实现。
9. 判断改动属于 core normalize、后端查询、SQL parser 还是 chain 参数生成。
10. 做最小源代码修改，保持公共 API 形状稳定。
11. 补充或更新最小测试/示例。

## 实现规则
- 不修改公共查询参数名，除非同步更新 `packages/types`。
- collection 和 localdb 行为应尽量一致。
- 只有在 IndexedDB 可以准确表示时才使用 `IDBKeyRange`。
- 复杂条件使用 cursor filtering 兜底。
- join 字段重名时保留 `table.field` 消歧行为。
- 修改 join 逻辑时保护 `TempTable` 的现有职责。

## 示例
新增 `age > 18` 支持时，检查：

```text
where 操作符类型
core normalize
collection range 创建
collection cursor 比较
localdb cursor 比较
SQL parser 映射，如 SQL 需要支持
```

修复字段 alias 时，检查：

```text
packages/collection/src/operation/datascraps.ts
packages/types/src/db/field.ts
plugins/chain/src/chain/select-chain.ts
SQL parser field 输出
```

## 验证
- 运行 `npm run check`。
- 验证单表查询。
- 验证 IndexedDB index 条件。
- 验证非 index 条件。
- 修改 join 时验证至少一个 join 场景。
- 修改 where 时验证 update/delete。


# 修改 SQL Parser 与 Middleware

## 目的
当修改 SQL 解析、SQL 到对象参数转换、对象参数到 SQL 转换、SQL middleware 或 parser grammar 时，使用本技能。

## 触发场景
- 用户要求支持新的 SQL 语法。
- 用户询问 `db.sql()` 为什么可用或不可用。
- 用户要求修改 `middle-parse-sql`。
- 用户要求修改 `middle-transform-sql`。
- 用户要求修改 `compiler/parser`。

## 工作流程
1. 先判断需求属于 SQL 解析、SQL middleware dispatch，还是反向 SQL 生成。
2. SQL 解析问题先读 `middles/middle-parse-sql/src/index.ts`。
3. 读取 parser 入口 `compiler/parser/src/index.ts`。
4. 需要 grammar 时再读 `compiler/parser/fragment`、`compiler/parser/peg`、`compiler/parser/scripts`。
5. 如果涉及旧的 sqlite-parser 逻辑，读 `middles/middle-parse-sql/src/sqlite.ts`。
6. 反向转换问题读 `middles/middle-transform-sql/src/transform/transform.ts`。
7. 确保生成对象参数符合 `packages/types/src/db`。
8. 确保 core normalize 能接受生成对象。
9. 给出 SQL 输入和期望对象输出示例。
10. grammar 输出属于需求范围时，重新构建 parser artifact。

## 实现规则
- `db.sql(sqlString)` 本身不足以执行 SQL，必须有 middleware/parser 把 SQL 转成可执行对象参数。
- SQL parser 输出必须映射到现有 `SupportCapacity`。
- SQL field alias 必须符合字段投影合同。
- SQL where 输出必须符合项目的条件组数组结构。
- 不支持的语法应给出清晰失败信息，不应悄悄返回空对象，除非必须保持历史行为。

## 示例
SQL：

```sql
select id, name from users where age > 18
```

概念上应转为：

```ts
{
  type: SupportCapacity.SELECT,
  data: {
    from: 'users',
    fields: ['id', 'name'],
    where: [
      {
        age: { attr: '>', value: 18 }
      }
    ]
  }
}
```

SQL：

```sql
insert into users (name, age) values ('a', 18)
```

概念上应转为：

```ts
{
  type: SupportCapacity.INSERT,
  data: {
    into: 'users',
    values: [{ name: 'a', age: 18 }]
  }
}
```

## 验证
- 运行 `npm run check`。
- grammar 变化后运行 parser 构建。
- SQL 转换变化至少验证 select、insert、update、delete。
- 确认 `db.sql()` 仍经过 middleware request 阶段。


# 审查 WebDB 代码变更

## 目的
当用户要求 review、检查风险、评估 PR 或分析当前修改时，使用本技能。

## 触发场景
- 用户说“review”、“帮我看下改动”、“检查风险”、“这个改动有没有问题”。
- 用户提交了查询、store、middleware、parser、build 或 chain 相关改动。
- 用户要求合并前检查。

## 工作流程
1. 查看 `git status --short`。
2. 用 `git diff --stat` 确认影响范围。
3. 对每个修改文件阅读 diff。
4. 根据修改位置阅读相关上下文文件，不只看 diff。
5. 优先找 bug、行为回归、类型破坏、跨包合同破坏、缺失测试。
6. 对查询/store 改动，检查 collection 和 localdb 是否需要同时调整。
7. 对公共 API 改动，检查 `packages/types`、chain、SQL middleware 和 README 是否受影响。
8. 对构建改动，检查 buildOptions、exports、dist/types 生成路径。
9. 输出按严重程度排序的问题。

## 输出规则
审查输出必须先列问题，再列总结。

推荐结构：

```text
发现的问题
开放问题
测试缺口
变更总结
```

每个问题应包含：

```text
严重程度
文件和行号
问题说明
为什么会出错
建议修复方向
```

## 风险检查清单
- 是否破坏 `AbstractDB` 合同。
- 是否破坏 `ResultData` 结构。
- 是否改变默认 active store。
- 是否让 SQL parser 输出和 core normalize 不匹配。
- 是否让 collection/localdb 行为不一致。
- 是否让 worker 模式无法构建。
- 是否误改 generated files。
- 是否缺少对应测试或验证。

## 验证
- 能运行测试时运行最小验证。
- 不能运行时说明原因。
- 如果没有发现问题，明确说“未发现明确问题”，并说明剩余风险或测试缺口。
