import {
  KW_ALTER,
  create_option_character_set_kw,
  __,
  KW_TABLE,
  COMMA,
  table_name,
  KW_ADD,
  KW_COLUMN,
  KW_DROP,
  column_ref,
  KW_MODIFY,
  KW_RENAME,
  KW_TO,
  KW_AS,
  ident
  } from '../common.peggy';
import { table_ref_list } from '../resource/table-list.peggy';
import { create_column_definition } from './create.peggy';


alter_stmt
  = alter_table_stmt

alter_table_stmt
  = KW_ALTER  __
    KW_TABLE __
    t:table_name __
    e:alter_action_list {
      return {
        name: t,
        actions: e || []
      }
}

alter_action_list
  = head:alter_action tail:(__ COMMA __ alter_action)* {
    let alters = [];
    if(head) {
      alters.push(head);
    }
    if(!tail || !tail.length) {
      return alters;
    }
    for (let index = 0; index < tail.length; index++) {
      const action = tail[index];
      if(!action || !action.length) continue;
      alters.push(action[3]);
    }
    return alters;
}


alter_action
  = ALTER_ADD_COLUMN
  / ALTER_DROP_COLUMN
  / ALTER_MODIFY_COLUMN
  / ALTER_CHANGE_COLUMN
//   / t:table_option {
//     t.resource = t.keyword
//     t[t.keyword] = t.value
//     delete t.value
//     return {
//       type: 'alter',
//       ...t,
//     }
//   }

ALTER_ADD_COLUMN
  = KW_ADD __
    kc:KW_COLUMN? __
    cd:create_column_definition {
      return {
        action: 'add',
        field: cd
      }
    }

ALTER_DROP_COLUMN
  = KW_DROP __
    kc:KW_COLUMN? __
    c:column_ref {
      return {
        action: "drop",
        field: {
            name: c
        }
      
      }
    }

ALTER_MODIFY_COLUMN
  = KW_MODIFY __
    kc:KW_COLUMN? __
    cd:create_column_definition __ af:alter_column_suffix? {
      return {
        action: 'modify',
        field: cd
      }
    }

// private
ALTER_RENAME_COLUMN
  = KW_RENAME __ KW_COLUMN __ c:column_ref __
  kw:(KW_TO / KW_AS)? __
  tn:column_ref {
    return {};
  }

// private
ALTER_RENAME_TABLE
  = KW_RENAME __
  kw:(KW_TO / KW_AS)? __
  tn:ident {
    return {};
  }

ALTER_CHANGE_COLUMN
  = 'CHANGE'i __ kc:KW_COLUMN? __ od:column_ref __ cd:create_column_definition __ af:alter_column_suffix? {
    return {
        action: "change",
        field: cd
      }
  }

alter_column_suffix
  = k:('after'i / 'first'i) __ i:column_ref {
    return {
      keyword: k,
      expr: i
    }
  }
