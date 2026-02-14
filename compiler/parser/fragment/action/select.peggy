
import { order_by_clause } from '../resource/order-by.peggy';
import { limit_clause } from '../resource/limit.peggy';
import {
  __,
  KW_SELECT,
  ___,
  KW_DISTINCT,
  KW_GROUP,
  KW_BY,
  KW_HAVING,
  COMMA,
  column_ref,
  KW_ORDER,
  KW_LIMIT,
  RPAREN
} from '../common.peggy';
import { column_clause } from '../resource/column-clause.peggy';
import { from_clause } from '../resource/from.peggy';
import { where_clause } from '../resource/where.peggy'

union_stmt
  = head:select_stmt tail: __ ob: order_by_clause? __ l:limit_clause? {
    return head;
  }


select_stmt
  = select_stmt_nake
  / s:('(' __ select_stmt __ ')') {
      return {
        ...s[2],
        parentheses_symbol: true,
      }
    }

select_stmt_nake
  =  __ KW_SELECT ___
    d:KW_DISTINCT?      __
    c:column_clause     __
    f:from_clause?      __
    w:where_clause?     __
    g:group_by_clause?  __
    h:having_clause?    __
    o:order_by_clause?  __
    l:limit_clause?  {

      return {
        from: f.froms || '',
        fields: c,
        join: f.joins || [],
        where: w,
        groupBy: g,
        having: h,
        order: o,
        limit: l
      }
  }

group_by_clause
  = KW_GROUP __ KW_BY __ head:column_ref tail:(__ COMMA __ column_ref)* {
    let groups = [head];
    if (tail) {
      groups = groups.concat(tail.map(item => item[3]));
    }
    return groups.join(',');
  }

having_clause
  = KW_HAVING __ h:$((!having_clause_stop .)+) {
    return h.trim();
  }

having_clause_stop
  = __ KW_ORDER __ KW_BY
  / __ KW_LIMIT
  / __ RPAREN
