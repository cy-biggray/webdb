const version = 2;
const structure = {
  dname: 'db4',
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
    }
  ],
  version
};
