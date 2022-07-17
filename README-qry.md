select * from tb where 条件1 and 条件2 or 条件3 and 条件4 or 条件5 and 条件6 and 条件7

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

