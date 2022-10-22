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
