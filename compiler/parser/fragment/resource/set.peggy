
import {
  __,
  COMMA,
  ident,
  DOT,
  additive_expr,
  KW_VALUES,
  LPAREN,
  RPAREN,
  column_name,
  quoted_ident,
  column_ref
  } from '../common.peggy';
  
set_list
= head:set_item tail:(__ COMMA __ set_item)* {
  let sets = [];
  if(head) {
    sets.push(head);
  }
  if(tail) {
    tail.forEach(item=>sets.push(item.pop()))
  }
  return sets;
  }


set_item
  = tbl:(ident __ DOT)? __ c:column_without_kw __ '=' __ v:additive_expr {
    let set = {
      key:{
        name:c,
        table:''
      },
      value:v
    }
    if(tbl) {
      set.key.table = tbl[0];
    }
    return set;
  }
  / tbl:(ident __ DOT)? __ c:column_without_kw __ '=' __ KW_VALUES __ LPAREN __ v:column_ref __ RPAREN {
      return { column: c, value: v, table: tbl && tbl[0], keyword: 'values' };
  }
column_without_kw
  = name:column_name {
    return name;
  }
  / quoted_ident

