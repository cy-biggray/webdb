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

## 方法

method| field |desc|
-----|-----|------|
initDb|no|初始化store|
createDb | no   |  创建store   |
get        | no    |  通过一个key获取内容 |
set        |no     |  通过key设置value     |
dbList    | no    |  获取支持的store列表  |
delDb    | dbName    |  根据store名称删除store |
updateDb| no    | 更新store
openDb | no     |  打开一个store
select   | qry     |  查询数据
insert   |  qry    |  添加数据
update | qry     | 更新数据
delete  | qry     |  删除数据
sql      |  sql:name | 执行sql语句
toSql   | parm   | 转换成sql语句
version| no      |  获取当前store版本号
switchOrigin | storeName |  切换sore源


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





