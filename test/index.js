/**
 ***** 以下都是基于同一个database。如果opendb打开的是一个新的database，就没有下面这些问题  *******
 *
 * 1. 当version不更新，使用openDB打开database时：
 *    就算数据结构不一致也不会触发数据结构的更新(当前没有强校验数据结构，indexeddb也没有做。)
 *
 * 2. 当升级version时，如果有重复的store name(store name 重复但是结构不一致时也不行)。会报错；如果有新的tables，则会添加上，
 *    但是已经存在的stores不会删除。只会增加新的store。
 *
 * 3. 如果想更新存在的store步骤：
 *     1. 打开database。
 *     2. 手动更新数据结构
 *     3. 开发者手动备份数据
 *     4. 删除数据库
 *     5. 创建一个新结构的数据库
 *     6. 根据新的数据结构选择性的导入数据
 *
 * todo... 后面的版本会考虑解决问题3。
 *
 */

const version = 2;
const structure = {
  dname: 'db1 ',
  tables: [
    {
      name: 'tb1',
      primaryKey: 'id',
      auto: true,
      fields: [
        {
          name: 'id',
          unique: true,
          default: 2,
          type: 'varchar(10)'
        },
        {
          name: 'name',
          unique: false,
          type: 'string'
        },
        {
          name: 'age',
          unique: false,
          type: 'string'
        }
      ]
    },
    {
      name: 'tb2',
      primaryKey: 'id',
      auto: true,
      fields: [
        {
          name: 'id',
          unique: true,
          default: 2,
          type: 'varchar(10)'
        },
        {
          name: 'name',
          unique: false,
          type: 'string'
        },
        {
          name: 'age',
          unique: false,
          type: 'string'
        }
      ]
    }
  ],
  version
};
