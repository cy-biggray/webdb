
import { KW_UPDATE, __, KW_SET } from '../common.peggy';
import { table_ref_list } from '../resource/table-list.peggy';
import { where_clause } from '../resource/where.peggy';
import { order_by_clause } from '../resource/order-by.peggy';
import { limit_clause } from '../resource/limit.peggy';
import { set_list } from '../resource/set.peggy';

update_stmt
= KW_UPDATE    __
  t:table_ref_list __
  KW_SET       __
  l:set_list   __
  w:where_clause? __
  or:order_by_clause? __
  lc:limit_clause? {
    return {
      from: t.froms || '',
      set: l || [],
      where: w,
      order:or,
      limit:lc
    }

  }
