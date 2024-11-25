import { TableFieldType } from '@dswda/types';

// 内部创建的表格->field的映射表

export const __internalTableField = '__iternal_table_field__';
export const __internalDatabase = '__iternal_database__';

// inner database default table

export const __internalDatabaseTable = [
  {
    // database -> table(field -> type)
    name: 'databases',
    primaryKey: 'id',
    auto: true,
    fields: [
      {
        name: 'id',
        type: TableFieldType.NUMBER
      },
      {
        name: 'fields',
        unique: false,
        type: TableFieldType.ARRAY
      },
      {
        name: 'databases',
        unique: false,
        type: TableFieldType.ANY
      },
      {
        name: 'tableName',
        unique: false,
        type: TableFieldType.ANY
      }
    ]
  }
  //   {
  //     name: 'tables',
  //     primaryKey: 'id',
  //     auto: true,
  //     fields: [
  //       {
  //         name: 'id',
  //         type: TableFieldType.NUMBER
  //       },
  //       {
  //         name: 'name',
  //         type: TableFieldType.ANY
  //       },
  //       {
  //         name: 'database',
  //         type: TableFieldType.ANY
  //       }
  //     ]
  //   }
];
