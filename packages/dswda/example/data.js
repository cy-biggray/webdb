const qry = {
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
    },
    {
      name: 'tb2',
      primaryKey: 'id',
      auto: true,
      fields: [
        {
          name: 'id',
          unique: false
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
      name: 'tb3',
      primaryKey: 'id',
      auto: true,
      fields: [
        {
          name: 'id',
          unique: false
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
  version: 1
};

const cDB = dbname => {
  return {
    dname: dbname,
    tables: [
      {
        name: 'tb1',
        primaryKey: 'id',
        fields: [
          {
            name: 'id',
            unique: false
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
        fields: [
          {
            name: 'id',
            unique: false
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
    version: 1
  };
};

// insert

// manager
//   .insert({
//     into: 'tb1',
//     values: [{ id: 2, age: 2, name: 'name2' }]
//   })
//   .then(res => {
//     console.log('insert 111', res);
//   });
