select * from tb where 条件1 and 条件2 or 条件3 and 条件4 or 条件5 and 条件6 and 条件7

# 可以尝试用正则匹配
## 正则匹配select。 未完成
"`
 '   select age from tb1 where age=1'.replace(/^\s*(select)\s+([*\w]+)\s+(from\s+(\w+)\s+(where\s+((\w+)(=|>|>=|<=|!=)(\w)))?)?/i,(str,...args)=>{
  console.log('22222',str,args)
  
}) 
`"

<!--
 执行顺序：
 from(from->on->join(left join|inner join | right join) ?v2) -> where -> (group by -> having ?v2)-> select 的字段 -> distinct -> order by -> limit

   where:
      or分割(拍平)
-->
# update
<!-- manager.update({
  from:'tb1',
  set:{
    a:1,
    b:2

  },
  where:{}

}) -->

# select
<!-- manager.select({
  from:"tb1",
  field:['age'],
  where:{
    age:1,
    name:'张三'
  },
  limit:3
}).then(res=>{
  console.log('lxh---select::::',res)
}) -->

# where写法

  # 1 (只能全是and) where {
    key1:'ggggg',
    key2:{
      attr:'=',
      value:1
    }
  }

  # 2 (只能一个or) where {
    and:{
      key1:'3333',
      key2:{
        attr:'=',
        value:'333'
      }

     }
     or:{
         key1:'3333',
        key2:{
          attr:'=',
          value:'333'
        }

     }
     order:{},
     group_by:{},
     having:{}

  }

  # 3 where (每一个对象就是一个and) [
      { key1:1,
        key2:{
            attr:'=',
            value:222
           }
      },
      {
        and:{
          key1:1,
          key2:{


          }
        }
      }
]
 <!-- where:{
           and:{
            // 两种写法
            // a:' like 2 '
            // a:{
            //     attr:">",
            //     value:'2'
            // }

           },
           or:{

           },
           and:{

           }
         1.  in:[1,2,3]
        2. in:{

        }

        } -->






# idb 顺序

# methods:
   # qry
   # select
   # insert
   # update
   # delete
   # tosql

   qry:{
    type:'select|insert update| delete',
    ...(select|insert update| delete)方法
   }


insert:{
  table:'table1',

}
select:{
  field:[],
  from:'table',
  where: {
    and:{
        a:1,
        b:2,
    },
    or:{
        c:3
    },
    or:{
        d:4
    },
    and:{
        e:5
    }
},
having:{

},
groupBy:{

},
limit:{

},
}

/*************middle data type**************************************/
// 1. middle抛出req和res方法
ctx:{
  req:{},
  res:{}
}
function f1(ctx,next){
  return {
    req(req){

    },
    res(req){

    }
  }

}
let {req,res} = f1();

// 2. req,res middle自行判断
  function f2(ctx) {
    let {req,res} = ctx;
    if(req){
        executeReqMethod()
    }
    if(res){
        executeResMethod()
    }
  }


/********************************************************************/

/* webdb类:{
//     1. 整体大小 size
//     2. 已使用大小   useSize
//     3. 未使用大小
//     4. 操作方法...f1(
//         1. dbs列表
//         2. db是否存在
//         3. 删除已有db
//         4. 创建db
//         5. 修改db
//         6. 打开db
//         7. 等等等等。。。。

//     ).
       5. 有一个公共设置属性  staticCollection {
             1. 是否选择底层的存储类型   比如：  indexDb,localstorerage ,自己设置的插件存储方式等等. 默认是  indexDb > localstorage > 自己加进去的插件(按照优先级来加载判断)
             2。 是否使用worker，默认不使用，或者可以选择自动 ，如果选择自动，则可以配置条件，在什么条件下去使用worker
             3. 可以选择查询类型，比如，强制使用sql查询，或者直接使用方法去查询。默认是
       }

       6. 给定当前所使用的存储类型是什么，比如当前使用的是indexDb的存储方式
       7.
// }

*/

// let db;
//  db =  webdb.createDb('创建db')   //如果db存在，则返回已经存在的db。如果要修改已经存在的db，可以使用 modifyDb，或者先删除db，然后再创建
//  db = webdb.modifyDb('修改db')   //修改已有db
//  db = dropDb('db名称')   //删除已有db

/*  tips： 返回的db是一个代理方法，不能直接修改现有属性，必须通过方法去执行。
// 其中包括属性  {
    1.  tables:  表的列表
    2. db名称
    3.
}

*/

