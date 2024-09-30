const path = require('path');

const actionResolve = filePath =>
  path.resolve(__dirname, '../fragment/action', filePath);

const actionConfig = {
  select: {
    start: ['union_stmt'],
    path: actionResolve('select.peggy')
  },
  insert: {
    start: ['replace_insert_stmt', 'insert_into_set'],
    path: actionResolve('insert.peggy')
  },
  update: {
    start: ['update_stmt'],
    path: actionResolve('update.peggy')
  },
  delete: {
    start: ['delete_stmt'],
    path: actionResolve('delete.peggy')
  }
};

module.exports = { actionConfig };
