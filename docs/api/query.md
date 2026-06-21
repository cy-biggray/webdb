# 数据查询 (Query)

WebDB 提供了非常强大的对象式查询能力，涵盖了你日常开发中需要的各种 SQL 语义。

## `db.select(options)`

查询数据的核心入口。

### 参数 `QueryOptions`

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `from` | `string` | 是 | 要查询的主表名。 |
| `fields` | `string[] \| FieldMeta[]` | 否 | 字段投影。默认查询所有字段（即 `*`）。 |
| `where` | `Where` | 否 | 查询条件。详见下文 Where 结构。 |
| `join` | `JoinMeta[]` | 否 | 多表联查定义。详见下文 Join 结构。 |
| `order` | `Order` | 否 | 排序规则。 |
| `limit` | `number` | 否 | 限制返回条数。 |

---

## 字段投影 (`fields`)

你可以指定只返回部分字段，或者使用别名 (Alias)。

```typescript
// 1. 只返回指定的字段
await db.select({
  from: 'users',
  fields: ['id', 'name']
});

// 2. 使用别名 (相当于 SELECT age AS userAge)
await db.select({
  from: 'users',
  fields: [
    'id',
    { value: 'age', alias: 'userAge' }
  ]
});
```

---

## 条件查询 (`where`)

`where` 的参数是一个**对象数组**。它的逻辑规则是：
- **数组内部的元素**之间是 **`OR` (或)** 的关系。
- **单个对象内部的键值对**之间是 **`AND` (且)** 的关系。

### 支持的操作符 (`attr`)
在对象的值中，你可以通过 `attr` 指定操作符。支持的操作符有：
- `=` (默认，可省略)
- `>`, `>=`, `<`, `<=`
- `!=` 或 `<>`
- `like`
- `in`
- `between`
- `is null`, `is not null`

### 示例

**示例 1：基础 AND 查询 (age > 18 且 status = 'active')**
```typescript
await db.select({
  from: 'users',
  where: [
    {
      age: { attr: '>', value: 18 },
      status: 'active' // 等价于 { attr: '=', value: 'active' }
    }
  ]
});
```

**示例 2：OR 查询 (age < 18 或 age > 60)**
```typescript
await db.select({
  from: 'users',
  where: [
    { age: { attr: '<', value: 18 } },  // 第一组条件
    { age: { attr: '>', value: 60 } }   // 第二组条件 (OR)
  ]
});
```

**示例 3：IN 和 LIKE 查询**
```typescript
await db.select({
  from: 'users',
  where: [
    {
      role: { attr: 'in', value: ['admin', 'editor'] },
      name: { attr: 'like', value: '%John%' }
    }
  ]
});
```

---

## 多表联查 (`join`)

WebDB 支持 `inner join`, `left join`, `right join` 和 `cross join`。

### `JoinMeta` 结构
| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| `type` | `'join' \| 'left' \| 'right' \| 'cross'` | 联表类型 |
| `table` | `string` | 要关联的表名 |
| `on` | `[string, string]` | 关联条件，例如 `['users.dept_id', 'departments.id']` |

### 示例
查询员工及其所属部门信息：

```typescript
await db.select({
  from: 'users',
  fields: [
    'users.name',
    { value: 'departments.name', alias: 'deptName' }
  ],
  join: [
    {
      type: 'left',
      table: 'departments',
      on: ['users.dept_id', 'departments.id']
    }
  ]
});
```

---

## 排序与分页 (`order`, `limit`)

```typescript
await db.select({
  from: 'users',
  where: [{ status: 'active' }],
  order: {
    field: 'created_at',
    type: 'DESC' // 'ASC' 或 'DESC'
  },
  limit: 10
});
```