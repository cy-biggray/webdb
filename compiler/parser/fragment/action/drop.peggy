import { KW_DROP, __, KW_TABLE, KW_DATABASE } from '../common.peggy';
import { table_ref_list } from '../resource/table-list.peggy';

drop_stmt
  = drop_table_stmt
  / drop_db_stmt

drop_table_stmt
  = a:KW_DROP __
    r:KW_TABLE __
    t:table_ref_list {
      let froms = t.froms || [];
      if(froms.length) {
        froms = froms.map(f=>f.name).filter(Boolean);
      }
      return {
        type: 'drop',
        table: froms
      }
}

drop_db_stmt
  = a:KW_DROP __
    r:KW_DATABASE __
    t:table_ref_list {
      let froms = t.froms || [];
      if(froms.length) {
        froms = froms.map(f=>f.name).filter(Boolean);
      }
      return {
        type: 'drop',
        database: froms
      }
}
 