
import { KW_DELETE, __ } from '../common.peggy';
import { from_clause } from '../resource/from.peggy';
import { where_clause } from '../resource/where.peggy';
import { limit_clause } from '../resource/limit.peggy';
import { order_by_clause } from '../resource/order-by.peggy';
import { table_ref_list } from '../resource/table-list.peggy';

delete_stmt
= KW_DELETE    __
  t: table_ref_list? __
  f:from_clause __
  w:where_clause? __
  or:order_by_clause? __
  l:limit_clause? {
    return {
      from:f.froms,
      where:w,
      order:or,
      limit:l
    }

  }
