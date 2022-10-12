# webdb

#### 介绍
一个前端缓存数据存储的库，内置了indexeddb和localstorage；支持sql语句，和反向转换sql。可以自定义我们自己的store方案。自定义的store支持接收sql或者一个对象。webdb会根据store接受的类型自动转换成对应的参数类型；


## 安装
```
  # 通过npm下载
 npm i webdb -S

```

## 快速上手
```
   
let { initDb } = webdb

  let app = initDb({
      dname:'db4',
      tables:[
        {
          name:'tb1',
          primaryKey:'id',
          auto:true,
          fields:[{
            name:'id',
            unique:true,
            default:2,
            type:'varchar(10)'
          },{
            name:'name',
            unique:false,
            type:'string',
          },{
            name:'age',
            unique:false,
            type:'string'
          }],
        }
      ],
      version:1
    })


 let manager = app.exec()

console.log('this is webdb manager',maanger)


```

## 方法集合

method| field |desc|
-----|-----|------|
initDb|qry::DataBase |初始化存储db|
createDb | qry::DataBase   |  创建一个存储db   |
get        | storeName:string    |  通过一个key获取内容 |
set        |{key:name,v:value} tip:个别store不支持     |  通过key设置value     |
dbList    | none   |  获取支持的store列表  |
delDb    | dbName::string    |  根据store名称删除store |
updateDb| qry::DataBase    | 更新store
openDb | dbName::string     |  打开一个store
select   |  qry::(SelectType or string)    |  查询数据
insert   |  qry::InsertType    |  添加数据
update | qry::UpdateType     | 更新数据
delete  | qry::DeleteType     |  删除数据
sql      |  sqlStr::string | 支持sql语法
version| qry::boolean      |  获取当前store版本号
switchOrigin | storeName::string |  切换store源


## type
方法中接收的类型
### DataBase

field |  type | desc |  required
-|-|-|-
dname| string | 存储db的名称|true
tables| Array<Table>|store的集合|false
version|boolean|存储db的版本|false

### Table

field |  type | desc |  required
-|-|-|-
name| store的名称 | 存储db的名称|true
fields| Array<FieldMeta>|store的集合|false
primaryKey|boolean|是否是唯一值|false
auto|boolean|主键是否自动递增|false

### FieldMeta

field |  type | desc |  required
-|-|-|-
name| string | 字段名|true
primaryKey|boolean|是否是主键唯一值|false default:false
auto|boolean|主键是否自动递增|false default:false
autoIncrement|boolean|同 auto|false  default:false
unique|boolean|是否是唯一值|false  default:false
type| FIELD_TYPE |字段值存储类型|false  default:text
notNull| none |-|false
dataType| none |-|false
default| none |-|false
multiEntry| none |-|false
enableSearch| none |-|false
keyPath| none |-|false


### BaseQry

field |  type | desc |  required
-|-|-|-
order|'asc' or 'desc'| 排序 |false default: 'desc'
groupBy|string or Array<string>| 分组 |false
having|object|和groupby一起使用，用于分类分组的条件|false
limit| number or Array<number> | 分页 | false
where| WhereQry |查询条件|false



### SelectType extends BaseQry

field |  type | desc |  required
-|-|-|-
from| string | 来源的store|true
fields| (Array<FieldMeta> or string or Array<string>)|查询的字段|false

### InsertType

field |  type | desc |  required
-|-|-|-
into| string | 来源的store|true
values| Array<InsertTypeMeta> | 插入的一个数组 |true

### UpdateType extends BaseQry

field |  type | desc |  required
-|-|-|-
from| string | 来源的store|true
set| Array<InsertTypeMeta> | 修改的对象 |true
where| WhereQry | 查询条件 |false


### DeleteType extends BaseQry

field |  type | desc |  required
-|-|-|-
from| string | 来源的store|true
where| WhereQry | 查询条件 |false




### InsertTypeMeta
{
  [key: string]: any;
}

### WhereQry

WhereQryObj | WhereQryArray | string;

### WhereQryArray
Array<WhereQryObj>

### WhereQryObj
{
  [key: string]: WhereQryObj | string | WhereQryValueObj;
}

### WhereQryValueObj

field |  type | desc |  required
-|-|-|-
attr| string | 字段名称|true
value| any|字段值|false
type|enum| 'and' or 'or' |false

















## middleware
webdb支持中间件，每次执行和完成后都会经过中间件的过滤。一个洋葱模型对象。

+ 稍后补充


## plugin
webdb支持插件，比如：增加日志插件，打点插件等；
+ 稍后补充

## 扩展store
webdb内置了indexeddb和localStorerage；但是他并不仅仅只有这些。他对外提供了一些接口和抽象类。只要去继承他，并且实现这些方法，就可以手动开发一个我们自己的store数据管理存储库。 如果你不想继承这些接口或者抽象类，那么只要按照他的规范也可以。他是宽松的；有两种方式去开发我们自定义的store
+ 开发一个clalss对象，并继承对外提供的interface或者abstruct
+ 直接按照规范去实现这些方法即可；

#### 稍后补充











## 开源协议

本项目基于 [MIT](https://zh.wikipedia.org/wiki/MIT%E8%A8%B1%E5%8F%AF%E8%AD%89),请自由的享受和参与开源。





