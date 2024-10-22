
import {KW_ORDER,__,KW_BY,COMMA,column,KW_DESC,KW_ASC} from '../common.peggy';
order_by_clause
  = KW_ORDER __ KW_BY __ l:order_by_list {
    return l;
    }

order_by_list
  = head:order_by_element tail:(__ COMMA __ order_by_element)* {
      // return createList(head, tail);
      let orders = [];
      if(head) {
        orders.push(head)
      }
      if(tail) {
        orders = orders.concat(tail.map(meta=>meta.pop()))
      }
      return orders;
    }


order_by_element
  = c:column __ d:(KW_DESC / KW_ASC)? {
    const obj = { field:c , sequence: d || 'ASC' };
    return obj;
  }
