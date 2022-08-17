# webdb  v1.x 不支持联表 | v2.x预备新增多表  | 后期考虑支持数据回滚

 # 1.创建db后，如果想再创建时，不成功。应该是需要先把当前的db连接关闭。，
 #   那么此时是创建这个db后将db的实例返回后，再把原来的退回来，还是直接就把新的db连接设置成活动db？？？

 # 2.  添加数据时， 如果传入一个数组，批量添加时，其实也是一个一个的promise添加的
   # 现在是直接一个promiseAll返回的。以后再看单个失败时，是否全部回归，使用事务来处理？？？

 # 3 where...in.. 

 # idb不提供，所以两种方案： 1. 游标梭哈，然后判断 2. 批量打开游标，然后合并,但是效率都不是特别好

# 4 处理器如果使用work连接池，怎么保证数据的一致性？  
  # 1. 添加一个表级锁，对请求进行分类，dml，select，然后插队进行操作  2. 所有的请求通过队列处理(大数据下，但是性能肯定没有1方案快)

# 5  需要加一个执行锁，来统一处理；考虑是放到core还是plugin下各自处理

# 6 where:{name:"like 1"} 这种写法，name的值统一会转换成string，不再区分其他类型。后期可考虑加一个其他类型 比如: where:{name:['like',1]} 

# 7 目前没有一个好的方式能处理当前以插件形式供能的结构使用work。  但是有几种思路可以尝试
   # 1 共享worker
   # 2  google有一个开源库 Comlink  ，可以进行rpc调用。可以尝试  https://blog.csdn.net/xgangzai/article/details/124013784      https://github.com/GoogleChromeLabs/comlink/blob/36d7bfae84f4fcacf2e6d922701dae331eece071/docs/examples/07-sharedworker-example/index.html





  



