


# 分段式正则
 ## field
  ### 匹配field 支持as，多个字段等。但是不支持函数
    "`eg::
    'age as age1,name , f1, max(test)'.match(/((([*\w]+\s*)(as\s+\w+)?),?(?=(\s|,)))+/mig)
    `"

  ### 匹配field 支持as 支持函数。ps: 还没有整理分组和规整数据结构
    "`
      'age as age1,name,f1 as ff1,max(test)'.match(/(((([*\w]+\s*)(as\s+\w+)?),?(?=(\s|,)))|(\w+\(\w+\)))+/mig)
    `"
    ## 



# select。 未完成-缺少 子查询(建议在函数中递归查询)，limit，order by  group by having 等
"`
1.先全局匹配，然后单个匹配  没有where
 str.match(/^(\s*select)\s+(?<field>\w+(\s*,\s*(\w+|(\w+\s+as\s+\w+)|(\w+\s*\(\s*\w+\s*\))))*)\s+from\s+(?<table>\w+)/im)

 <!--where str.match(/\s+where\s+(?<where>.+)(?=((\s+limit)|(\s+group)|(\s+order)|(.+?)))/im) -->

 2. 带检索where -就是上面的where和select合并
  str.match(/^(\s*select)\s+(?<field>\w+(\s*,\s*(\w+|(\w+\s+as\s+\w+)|(\w+\s*\(\s*\w+\s*\))))*)\s+from\s+(?<table>\w+)(\s+where\s+(?<where>.+)(?=((\s+limit)|(\s+group)|(\s+order)|(.+?))))?/im)

3.第一版
 '   select age from tb1 where age=1'.replace(/^\s*(select)\s+([*\w]+)\s+(from\s+(\w+)\s+(where\s+((\w+)(=|>|>=|<=|!=)(\w)))?)?/i,(str,...args)=>{
  console.log('22222',str,args)
  
}) 
`"

# insert -where 
"`
str = `insert into tb1(a,b,c) values(1,2,'a')`
str.match(/^(\s*insert)\s+into\s+(?<table>.+?)\((?<fields>.+?(,.+?)*)\s*\)\s+values\((?<values>.+?(,.+?)*)\)/i)

`"

# update
"`
str = ' update tb1 set a=1,b=2 ,c>=3 where age =1'
str.match(/^(\s*update\s+(?<table>\w+)\s+set\s+(?<set>([\s,]*\w+[=><\(>=\)]\w+\s*)+))/im)

`"

# delete
"`
str = 'delete from tb1 where a=1'
str.match(/^(\s*delete)\s+from\s+(?<table>\w+)\s*(where\s+(?<where>\w+\s*[=><]\s*\w+))?/im)
`"




# 动态拼接拼接sql
"`
/**
 * 动态拼接sql
 * eg: joinsql('select * from rb1 where a=? and b=?',1,'2')
 * return 'selet * from tb1 where a=1 and b="2"'
 * @returns  str
 */
function jointSql() {
  // eslint-disable-next-line prefer-rest-params
  const params = [...arguments];
  if (!params.length) return '';
  if (params.length === 1) return params[0];
  const str = params.shift();
  if (!str.trim()) return '';
  let index = 0;
  return str.replace(/(?<!(['"]\s?))\?/gi, function (str, ...args) {
    const meta = params[index];
    let value;
    if (Object.prototype.toString.call(meta) === '[object Number]') {
      value = meta;
    } else {
      value = JSON.stringify(meta);
    }
    index++;
    return value;
  });
}

`"


# limit 
"`
str = 'a=1 and (b=2 or c=3) and d=4 limit 4 group by name'
str.match(/limit\s*(?<limit>\w+(,\w+)?)(?=\s+)?/i)
`"

# group by having
"`
str = 'a=1 and (b=2 or c=3) and d=4 limit 4,5 group by name having a>1'
str.match(/group\s+by\s+(?<group_by>\w+)(\s+having\s+(?<having>\w+\s*[=><]\s*\w+))?/im)
`"

# order by 
"`
str = 'from tb1 ordeR by name DESC'
str.match(/order\s+by\s+(?<order_by>\w+(,\w+)*)(?<order>\s+(asc|desc))?/im)
`"


# where 
"`
<!-- str=  'a=1 and (b=2 or c=3) and (d=4 or e=5)' -->
<!-- 匹配括号  /\((?<kh>[\w=\s]+)\)/gim -->
`"



# 获取dom属性值
"`
  getDomAttr(str, attr = 'class') {
      if(!str) return false;
      const regStr = `(?<=${attr}=\\s*['"]\\s*)(?<value>\\w*)(?=\\s*['"]\\s*)`;
      return str.match(new RegExp(regStr, 'ig'));
    }

`"
