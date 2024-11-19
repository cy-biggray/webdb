import { KW_FROM,__ } from '../common.peggy';
import { alias_clause } from './alias.peggy';
import { table_ref_list } from './table-list.peggy';

from_clause
  = KW_FROM __ l:table_ref_list {
    return l;
    }
