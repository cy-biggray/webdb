const path = require('path');

const actionResolve = filePath =>
  path.resolve(__dirname, '../fragment/action', filePath);

const actionConfig = {
  'select (DQL)': {
    start: ['union_stmt'],
    path: actionResolve('select.peggy')
  },
  'insert (DML)': {
    start: ['replace_insert_stmt', 'insert_into_set'],
    path: actionResolve('insert.peggy')
  },
  'update  (DML)': {
    start: ['update_stmt'],
    path: actionResolve('update.peggy')
  },
  'delete  (DML)': {
    start: ['delete_stmt'],
    path: actionResolve('delete.peggy')
  },
  'drop  (DDL)': {
    start: ['drop_stmt'],
    path: actionResolve('drop.peggy')
  },
  'create  (DDL)': {
    start: ['create_stmt'],
    path: actionResolve('create.peggy')
  },
  'rename  (DDL)': {
    start: ['rename_stmt'],
    path: actionResolve('rename.peggy')
  },
  'alter  (DDL)': {
    start: ['alter_stmt'],
    path: actionResolve('alter.peggy')
  }
};

module.exports = { actionConfig };
