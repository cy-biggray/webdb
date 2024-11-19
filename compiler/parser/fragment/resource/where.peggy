

import { KW_WHERE, __, KW_AND, KW_OR, COMMA } from '../common.peggy';
import { expr } from './expr.peggy';

where_clause
  = KW_WHERE __ e:or_and_where_expr {
    return e;
    }

or_and_where_expr
	= head:expr tail:(__ (KW_AND / KW_OR / COMMA) __ expr)* {
    let wheres = []
    if(head) {
      wheres = wheres.concat(head);
    }
    if(!tail) return wheres;

    for (let index = 0; index < tail.length; index++) {
      const meta = tail[index];
      const oneWheres = meta.pop();
      wheres = wheres.concat(oneWheres);
    }

    return wheres
  }
