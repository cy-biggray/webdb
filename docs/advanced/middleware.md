# 中间件机制 (Middleware)

WebDB 的中间件架构借鉴了 Node.js 社区中经典的“洋葱模型” (类似于 Koa)。

通过中间件，你可以在一个请求抵达真正的数据库存储引擎（Store）之前，或者在存储引擎返回结果之后，对数据进行**拦截、校验、修改**甚至**阻断**。

---

## 中间件的生命周期

一次标准的数据库操作（如 `db.select`）会经历以下两个阶段：

1. **Request 阶段（入站）**：你的参数首先会经过所有的中间件，按照 `addMiddle` 注册的顺序执行。你可以在这个阶段修改查询参数，或者直接抛出错误拦截请求。
2. **[Store 引擎执行]**：底层的 IndexedDB 或 LocalDB 拿到处理后的参数，去磁盘读写数据。
3. **Response 阶段（出站）**：引擎返回了结果，结果会按注册的**逆序**再次穿过中间件。你可以在这里对数据进行脱敏、解密或格式化。

---

## 如何编写一个自定义中间件？

要编写一个中间件，你需要实现 `MiddleWare` 接口，它包含 `request` 和 `response` 两个可选的钩子函数。

### 示例 1：请求耗时日志中间件

这个中间件会在请求发起时记录时间，在结果返回时计算耗时。

```typescript
import { createDB, appStart } from 'dswda';

// 1. 定义中间件
const loggerMiddleware = {
  name: 'LoggerMiddleware', // 给中间件起个名字
  
  // 拦截请求
  request(context) {
    // context.parm 包含了本次操作的参数
    // 我们在上下文中挂载一个 startTime
    context.startTime = Date.now();
    console.log(`[DB Request] Type: ${context.type}`, context.parm);
    
    // 必须返回 context，否则请求会被中断
    return context; 
  },
  
  // 拦截响应
  response(context) {
    const cost = Date.now() - context.startTime;
    console.log(`[DB Response] Cost: ${cost}ms, Status: ${context.res.type === 0 ? 'Success' : 'Fail'}`);
    
    // 必须返回 context
    return context;
  }
};

const app = createDB();
// 2. 注册中间件
app.addMiddle(loggerMiddleware);

const db = appStart(app);
```

### 示例 2：数据加密中间件

如果你要在存入 IndexedDB 之前对密码字段进行加密，读出来时进行解密：

```typescript
const cryptoMiddleware = {
  name: 'CryptoMiddleware',
  
  request(context) {
    // 如果是插入操作，对密码进行加密
    if (context.type === 'insert' && context.parm.into === 'users') {
      context.parm.values = context.parm.values.map(user => ({
        ...user,
        password: myEncryptFunction(user.password) // 伪代码：你的加密逻辑
      }));
    }
    return context;
  },
  
  response(context) {
    // 如果是查询操作，对密码进行解密
    if (context.type === 'select' && context.parm.from === 'users' && context.res.type === 0) {
      context.res.result = context.res.result.map(user => ({
        ...user,
        password: myDecryptFunction(user.password) // 伪代码：你的解密逻辑
      }));
    }
    return context;
  }
};
```

---

## 官方中间件

目前，WebDB 官方维护了最核心的一个中间件：
- **`@dswda/middle-parse-sql`**: 这是一个纯 `request` 拦截中间件。它专门拦截 `context.type === 'sql'` 的请求，将 SQL 字符串解析为对象树后，把请求伪装成普通的 `select` 或 `insert` 传递给底层。详见 [SQL 解析中间件](./sql-parser.md)。