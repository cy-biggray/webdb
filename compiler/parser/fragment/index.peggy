import { __, SEMICOLON, init_config } from './common.peggy';
import { union_stmt } from './action/select.peggy';
import { delete_stmt } from './action/delete.peggy';
import { replace_insert_stmt, insert_into_set } from './action/insert.peggy';
import { update_stmt } from './action/update.peggy';
import { drop_stmt } from './action/drop.peggy';
import { create_stmt } from './action/create.peggy';
import { alter_stmt } from './action/alter.peggy';
import { rename_stmt } from './action/rename.peggy';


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
  / drop_stmt
  / create_stmt
  / rename_stmt
  / alter_stmt