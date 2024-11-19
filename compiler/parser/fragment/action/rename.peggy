import {
  KW_RENAME,
  __,
  KW_TABLE,
  COMMA,
  table_name,
  KW_TO
  } from '../common.peggy';

rename_stmt
  = KW_RENAME  __
    KW_TABLE __
    t:table_to_list {
      return t;
}

table_to_list
  = head:table_to_item tail:(__ COMMA __ table_to_item)* {
      let rts = [];
      if(head) {
        rts.push(head);
      }
      if(!tail || !tail.length) {
        return rts;
      }
      for (let index = 0; index < tail.length; index++) {
        const rt = tail[index];
        if(!rt || !rt.length) continue;
        rts.push(rt[3]);
      }
      return rts;
}

table_to_item
  = head:table_name __ KW_TO __ tail:table_name {
    return {
        oldName: head,
        name: tail
    }
}



