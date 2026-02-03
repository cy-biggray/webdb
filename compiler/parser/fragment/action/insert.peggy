
import {
  __,
  KW_INTO,
  table_name,
  KW_INSERT,
  KW_REPLACE,
  KW_VALUES,
  COMMA,
  LPAREN,
  RPAREN,
  KW_SET
  } from '../common.peggy';
import { set_list } from '../resource/set.peggy';
import { expr } from '../resource/expr.peggy';

replace_insert_stmt
  = ri:replace_insert       __
    KW_INTO?                 __
    t:table_name  __
    // p:insert_partition? __ LPAREN __ c:column_list  __ RPAREN __ // todo...不存在分区表
    v:insert_value_clause __
    // odp:on_duplicate_update_stmt?   //todo.... 不存在主键或者唯一键冲突
    {
      return {
        into: t,
        values: v
      }

    }



replace_insert
  = KW_INSERT   { return 'insert'; }
  / KW_REPLACE  { return 'replace'; }


insert_value_clause
  = value_clause

value_clause
  = KW_VALUES __ l:value_list  {
    return l;
    }

value_list
  = head:value_item tail:(__ COMMA __ value_item)* {
      // 修复：返回所有值，而不仅仅是 head
      const list = [head];
      if (tail && tail.length) {
        tail.forEach(item => list.push(item[3])); // item[3] 是 value_item
      }
      return list;
    }

// LPAREN,RPAREN
value_item
  = LPAREN __ l:expr_list  __ RPAREN {
      return l;
    }


expr_list
  = head:expr tail:(__ COMMA __ expr)* {
    let list = [];
    if(head) {
      list.push(head.pop());
    }
    if(tail) {
      tail.forEach(item=>list.push(item.pop().pop()));
    }
    return list;
  }


insert_into_set
= ri:replace_insert __
  KW_INTO __
  t:table_name  __
  // p:insert_partition? __ //todo...不存在分区表。
  KW_SET       __
  l:set_list   __
  // odp:on_duplicate_update_stmt?   //todo.... 不存在主键或者唯一键冲突
  {
    return {
      into: t,
      values:l
    }

  }
