# 自定义 Store 引擎

WebDB 的架构设计是高度解耦的。如果你觉得内置的 `indexeddb` 或 `localdb` 无法满足你的需求（例如：你想基于 WebSQL、内存变量，甚至通过 WebSocket 发送到远端服务器来存储数据），你可以轻松地接入你自己的 Store。

---

## `AbstractDB` 契约

要实现一个自定义 Store，你只需要创建一个类，并实现 `@dswda/types` 中定义的 `AbstractDB` 抽象接口。

一个极简的 Store 框架长这样：

```typescript
import { AbstractDB, DataBase, QueryOptions, InsertType, UpdateType, DeleteType, Table } from '@dswda/types';

export class MyCustomStore implements AbstractDB {
  // 1. 引擎的唯一标识名称
  name = 'my-custom-store';

  // 2. 初始化环境，返回是否支持当前浏览器
  accept(): boolean {
    return true; // 例如检查 window.mySpecialStorage !== undefined
  }

  // 3. 实现核心的数据定义方法 (DDL)
  async createDB(parm: DataBase): Promise<any> { ... }
  async initDB(parm: DataBase): Promise<any> { ... }
  async delDB(dname: string): Promise<any> { ... }
  async createTable(table: Table, version?: number): Promise<any> { ... }
  async dropTable(tableName: string, version?: number): Promise<any> { ... }
  async alterTable(table: Table, version?: number): Promise<any> { ... }

  // 4. 实现核心的数据操作方法 (DML)
  async select(parm: QueryOptions): Promise<any> { ... }
  async insert(parm: InsertType): Promise<any> { ... }
  async update(parm: UpdateType): Promise<any> { ... }
  async del(parm: DeleteType): Promise<any> { ... }

  // 5. 声明你的引擎支持哪些能力
  suppoerMethods(): string[] {
    return ['select', 'insert', 'update', 'del', 'initDB'];
  }
  
  existMethod(methodName: string): boolean {
    return this.suppoerMethods().includes(methodName);
  }
  
  isSupportMethod(methodName: string): boolean {
    return this.existMethod(methodName);
  }
}
```

---

## 注册与激活自定义 Store

当你完成了你的自定义 Store 类后，你需要把它注册到 App 实例中，并将它设置为激活状态：

```typescript
import { createDB, appStart } from 'dswda';
import { MyCustomStore } from './my-custom-store';

const app = createDB();

// 1. 实例化你的 Store
const myStore = new MyCustomStore();

// 2. 注册到 App 中
app.useStore(myStore);

const db = appStart(app);

// 3. 切换激活的引擎为你自己的引擎
db.switchOrigin('my-custom-store');

// 现在，所有的查询都会路由到 MyCustomStore.prototype.select() 中执行！
await db.select({ from: 'users' });
```

---

## 返回值规范

为了让上层的 `db` API Manager 能够统一处理结果并触发 Middleware 的 `response` 钩子，你的自定义 Store 在实现 `select`, `insert` 等方法时，**必须返回标准的数据结构或抛出异常**，建议使用 `@dswda/shared` 提供的 `resultCB` 或 `resultFactory` 来生成标准的 `ResultData` 对象。