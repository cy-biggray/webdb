import { 
  table_value,
  literal,
  quoted_ident_type,
  ___,
  KW_OR,
  __,
  KW_AND,
  additive_expr,
  arithmetic_comparison_operator,
  KW_DEFAULT,
  KW_BETWEEN,
  KW_IN,
  KW_IS,
  KW_NOT,
  KW_NULL,
  LPAREN,
  RPAREN,
  COMMA
  } from '../common.peggy';
import { like_op_right } from './like.peggy';


expr
  = _expr
  //  暂不支持子查询。对于前端使用者而言太复杂，上手成本太高
  //  / union_stmt

default_expr
  = KW_DEFAULT __ ce:expr {
    return ce;
}

_expr
  = or_expr
  // / unary_expr  //暂不支持运算符

or_expr
  = head:and_expr tail:(___ KW_OR __ and_expr)* {
      let whereList = [];
      if(head) {
        whereList.push(head);
      }
      if(!tail) return whereList;
      for (let index = 0; index < tail.length; index++) {
        const orWhere = tail[index];
        whereList.push(orWhere.pop());
      }
      return whereList;
    }

and_expr
  = head:not_expr tail:(___ KW_AND __ not_expr)* {
    let andWhere = {};
    if(head) {
      Object.assign(andWhere,head);
    }
    if(tail) {
      for (let index = 0; index < tail.length; index++) {
        const meta = tail[index];
        let whereUple = meta.pop();
        Object.assign(andWhere,whereUple);

      }
    }
    return andWhere;
    }


not_expr
  = comparison_expr
  //  暂不支持表达式
  // / exists_expr
  // / (KW_NOT / "!" !"=") __ expr:not_expr
  // {
  //     return createUnaryExpr('NOT', expr);
  // }

comparison_expr
  = left:additive_expr __ rh:comparison_op_right? {

      // if (rh === null) return left;
      // else if (rh.type === 'arithmetic') return createBinaryExprChain(left, rh.tail);
      // else return createBinaryExpr(rh.op, left, rh.right);
      return {[left]:rh}
    }
  // / literal_string
  // / column_ref


comparison_op_right
  = arithmetic_op_right
  / in_op_right
  / between_op_right
  / is_op_right
  / like_op_right
  // / regexp_op_right  // todo... 不支持正则

arithmetic_op_right
  = l:(__ arithmetic_comparison_operator __ value:table_value !{
    if(Object.prototype.toString.call(value) !== '[object String]') {
      return false;
    }
      return reservedMap[value.toUpperCase()];

  })+ {
      return {
        attr: l[0][1],
        value: l[0][3]
      }
    }

in_op_right
  = __ KW_IN __ LPAREN __ head:condition_value tail:(__ COMMA __ condition_value)* __ RPAREN {
      let values = [head];
      if (tail) {
        values = values.concat(tail.map(item => item[3]));
      }
      return {
        attr: 'in',
        value: values
      }
    }

between_op_right
  = __ KW_BETWEEN __ start:condition_value ___ KW_AND __ end:condition_value {
      return {
        attr: 'between',
        value: [start, end]
      }
    }

is_op_right
  = __ KW_IS __ notMeta:(KW_NOT __)? right:is_value {
      return {
        attr: notMeta ? '!=' : '=',
        value: right
      }
    }

condition_value
  = literal
  / quoted_ident_type
  / table_value

is_value
  = null_value
  / condition_value

null_value
  = KW_NULL {
      return null;
    }


