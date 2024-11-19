
import { 
  __,
  COMMA,
  table_name,
  KW_ON,
  KW_LEFT,
  KW_OUTER,
  KW_JOIN,
  KW_RIGHT,
  KW_INNER
  } from '../common.peggy';
import { alias_clause } from './alias.peggy';
import { or_and_where_expr } from './where.peggy';

table_ref_list
  = head:table_base
    tail:table_ref* {
      let froms = [];
      let joins = [];
      if(head) {
        froms.push(head)
      }
      if(!tail) return {froms,joins};
      for (let index = 0; index < tail.length; index++) {
        const meta = tail[index];
        if(meta.type) {
          joins.push(meta)
        }else{
          froms.push(meta)
        }

      }
      return {froms,joins};
    }

table_ref
  = __ COMMA __ t:table_base {
    return t;
    }
  / __ t:table_join {
    return t;
    }


table_join
  =  op:join_op __ t:table_base __ expr:on_clause? {
    const {name,as} = t || {}
    return {
      name,
      as,
      type: op,
      on: expr || []
    }
    }

on_clause
  = KW_ON __ e:or_and_where_expr {
    return e;
    }


join_op
  = KW_LEFT __ KW_OUTER? __ KW_JOIN { return 'LEFT JOIN'; }
  / KW_RIGHT __ KW_OUTER? __ KW_JOIN { return 'RIGHT JOIN'; }
  / (KW_INNER __)? KW_JOIN { return 'INNER JOIN'; }


table_base
  = t:table_name __ alias:alias_clause?  {
    return {
      name: t,
      as: alias || ''
    }
    }
