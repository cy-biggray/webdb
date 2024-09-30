import {KW_ALL,STAR,ident_start,__,COMMA,ident,DOT} from '../common.peggy';
import {alias_clause} from './alias.peggy';
column_clause
  = head: (KW_ALL / (STAR !ident_start) / STAR) tail:(__ COMMA __ column_list_item)* {
      let fields = [];
      return [{name:'*'}]
      //  if(head) {
      //   return [{name:'*'}]
      // }
      // if(!tail || !tail.length) return []
      // return createFields(tail);
    }
  / head:column_list_item tail:(__ COMMA __ column_list_item)* {
    let fields = [];

    if(head) {
      fields.push(head)
    }
    if(tail) {
     fields =  fields.concat(tail.map(item=>item.pop()))
    }
    return fields;
    }

column_list_item
  = tbl:(ident __ DOT)? __ STAR {
      const table = tbl && tbl[0] || null;
      return {
        name:"*"
      }
    }
  / e:(ident __ DOT __ ident) __ alias:alias_clause? {
    return {
      name: e[0]+''+e[2]+e[4],
      as:alias
    }
  }

  / e:ident __  alias:alias_clause? {
      return {
        name: e,
        as:alias
      }
    }



