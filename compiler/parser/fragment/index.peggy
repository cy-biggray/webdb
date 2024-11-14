import { __,SEMICOLON,init_config } from './common.peggy';
import { union_stmt } from './action/select.peggy';
import { delete_stmt } from './action/delete.peggy';
import { replace_insert_stmt,insert_into_set } from './action/insert.peggy';
import { update_stmt } from './action/update.peggy';

{

  let reservedMap = {'FROM':true,'JOIN':true,
  'ON':true,'WHERE':true,'ORDER':true,'BY':true,'GROUP':true,'LEFT':true,'RIGHT':true,'SET':true}
  function createFields(tail) {
    const fields = []
    for (let i = 0; i < tail.length; i++) {
      delete tail[i][po].tableList
      delete tail[i][po].columnList
      fields.push(tail[i][po]);
    }
    return fields;
  }

  exports.getConfig = getConfig;

}


start
  = __ n:(multiple_stmt) {
    return n
  }
  / init_config

multiple_stmt
  = head:crud_stmt tail:(__ SEMICOLON)* {
    return head;
    }


/* functions */

crud_stmt
  = union_stmt
  / update_stmt
  / replace_insert_stmt
  / insert_into_set
  / delete_stmt
  // / cmd_stmt  todo... 暂时不支持dtl
