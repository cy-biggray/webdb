

{
  let reservedMap = {'FROM':true,'JOIN':true,
  'ON':true,'WHERE':true,'ORDER':true,'BY':true,'GROUP':true,'LEFT':true,'RIGHT':true,'SET':true}
  function createFields(tail) {
    const fields = []
    for (let i = 0; i < tail.length; i++) {
      delete tail[i][po].tableList
      delete tail[i][po].columnList
      fields.push(tail[i][po]);
    }
    return fields;
  }

}


start
  = __ n:(multiple_stmt) {
    return n
  }

multiple_stmt
  = head:crud_stmt tail:(__ SEMICOLON)* {
    return head;
    }

/* functions */

crud_stmt
  = union_stmt
  / update_stmt
  / replace_insert_stmt
  / insert_into_set
  / delete_stmt
  // / cmd_stmt  todo... 暂时不支持dtl

__
  = (whitespace / comment)*

whitespace =
  [ \t\n\r]

comment
  = block_comment
  / line_comment
  / pound_sign_comment

block_comment
  = "/*" (!"*/" char)* "*/"

char = .

line_comment
  = "--" (!EOL char)*

pound_sign_comment
  = "#" (!EOL char)*

EOL
  = EOF
  / [\n\r]+

EOF = !.

SEMICOLON = ';'

union_stmt
  = head:select_stmt tail: __ ob: order_by_clause? __ l:limit_clause? {
    return head;
  }

order_by_clause
  = KW_ORDER __ KW_BY __ l:order_by_list {
    return l;
    }

KW_ORDER    = "ORDER"i      !ident_start

ident_start = [A-Za-z_]

KW_BY       = "BY"i         !ident_start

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

COMMA     = ','

order_by_element
  = c:column __ d:(KW_DESC / KW_ASC)? {
    const obj = { field:c , sequence: d || 'ASC' };
    return obj;
  }

column
  = name:column_name !{ return reservedMap[name.toUpperCase()] === true; } { return name; }
  / quoted_ident

column_name
  =  start:ident_start parts:column_part* { return start + parts.join(''); }

column_part  = [A-Za-z0-9_:]

quoted_ident
  = v:(double_quoted_ident / single_quoted_ident / backticks_quoted_ident) {
    return v
  }

double_quoted_ident
  = '"' chars:[^"]+ '"' {
    return chars.join('')
  }

single_quoted_ident
  = "'" chars:[^']+ "'" {
    return chars.join('')
  }

backticks_quoted_ident
  = "`" chars:[^`]+ "`" {
    return chars.join('')
  }

KW_DESC     = "DESC"i       !ident_start { return 'DESC'; }

KW_ASC      = "ASC"i        !ident_start { return 'ASC'; }

limit_clause
  = KW_LIMIT __ i1:(literal_numeric) __ tail:((COMMA / KW_OFFSET) __ literal_numeric)? {
      if(!tail) {
        return i1;
      }
      return i1+','+tail[2]
    }

KW_LIMIT    = "LIMIT"i      !ident_start

literal_numeric
  = n:number {
      // if (n && n.type === 'bigint') return n
      // return { type: 'number', value: n };
      return n;
    }

number
  = digits

digits
  = digits:digit+ { return digits.join(""); }

digit   = [0-9]

KW_OFFSET   = "OFFSET"i     !ident_start { return 'OFFSET'; }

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
    // g:group_by_clause?  __  // todo...暂不支持group by语法。
    // h:having_clause?    __
    o:order_by_clause?  __
    l:limit_clause?  {

      return {
        from: f.froms || '',
        fields: c,
        join: f.joins || [],
        where: w,
        order: o,
        limit: l
      }
  }

KW_SELECT   = "SELECT"i     !ident_start

___
  = (whitespace / comment)+

KW_DISTINCT = "DISTINCT"i   !ident_start { return 'DISTINCT';}

column_clause
  = head: (KW_ALL / (STAR !ident_start) / STAR) tail:(__ COMMA __ column_list_item)* {
      let fields = [];
      return [{name:'*'}]
      //  if(head) {
      //   return [{name:'*'}]
      // }
      // if(!tail || !tail.length) return []
      // return createFields(tail);
    }
  / head:column_list_item tail:(__ COMMA __ column_list_item)* {
    let fields = [];

    if(head) {
      fields.push(head)
    }
    if(tail) {
     fields =  fields.concat(tail.map(item=>item.pop()))
    }
    return fields;
    }

KW_ALL      = "ALL"i        !ident_start { return 'ALL'; }

STAR      = '*'

column_list_item
  = tbl:(ident __ DOT)? __ STAR {
      const table = tbl && tbl[0] || null;
      return {
        name:"*"
      }
    }
  / e:(ident __ DOT __ ident) __ alias:alias_clause? {
    return {
      name: e[0]+''+e[2]+e[4],
      as:alias
    }
  }

  / e:ident __  alias:alias_clause? {
      return {
        name: e,
        as:alias
      }
    }

ident
  = name:ident_name !{ return reservedMap[name.toUpperCase()] === true; } {
      return name;
    }
  / name:quoted_ident {
      return name;
    }

ident_name
  =  start:ident_start parts:ident_part* { return start + parts.join(''); }

ident_part  = [A-Za-z0-9_]

DOT       = '.'

alias_clause
  = KW_AS ___ i:alias_ident {
     return i;
    }
  / KW_AS? __ i:ident {
    return i;
    }

KW_AS       = "AS"i         !ident_start

alias_ident
  = name:ident_name !{
      if (reservedMap[name.toUpperCase()] === true) throw new Error("Error: "+ JSON.stringify(name)+" is a reserved word, can not as alias clause");
      return false
    } {
      return name;
    }
  / name:quoted_ident {
      return name;
    }

from_clause
  = KW_FROM __ l:table_ref_list {
    return l;
    }

KW_FROM     = "FROM"i       !ident_start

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

table_base
  = t:table_name __ alias:alias_clause?  {
    return {
      name: t,
      as: alias || ''
    }
    }

table_name
  = dt:ident tail:(__ DOT __ ident)? {
    if(!tail) return dt;
    return dt+'.'+tail[3]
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

join_op
  = KW_LEFT __ KW_OUTER? __ KW_JOIN { return 'LEFT JOIN'; }
  / KW_RIGHT __ KW_OUTER? __ KW_JOIN { return 'RIGHT JOIN'; }
  / (KW_INNER __)? KW_JOIN { return 'INNER JOIN'; }

KW_LEFT     = "LEFT"i     !ident_start

KW_OUTER    = "OUTER"i    !ident_start

KW_JOIN     = "JOIN"i     !ident_start

KW_RIGHT     = "RIGHT"i     !ident_start

KW_INNER    = "INNER"i    !ident_start

on_clause
  = KW_ON __ e:or_and_where_expr {
    return e;
    }

KW_ON       = "ON"i       !ident_start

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

expr
  = _expr

_expr
  = or_expr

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

KW_OR       = "OR"i         !ident_start { return 'OR'; }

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

KW_AND      = "AND"i        !ident_start { return 'AND'; }

not_expr
  = comparison_expr

comparison_expr
  = left:additive_expr __ rh:comparison_op_right? {

      // if (rh === null) return left;
      // else if (rh.type === 'arithmetic') return createBinaryExprChain(left, rh.tail);
      // else return createBinaryExpr(rh.op, left, rh.right);
      return {[left]:rh}
    }

additive_expr
  = t:table_name {
    return t;
  }

comparison_op_right
  = arithmetic_op_right
  // / in_op_right
  // / between_op_right  // todo...暂不支持between
  // / is_op_right
  / like_op_right

like_op_right
  // = op:like_op __ right:(literal / comparison_expr) {
  = op:like_op __ right:(literal) {
      // return { op: op, right: right };
      return {
        attr: 'like',
        value: right
      }
    }

literal
  = literal_numeric
  // / b:'BINARY'i? __ s:literal_string ca:(__ collate_expr)? {
  //   if (b) s.prefix = b.toLowerCase()
  //   if (ca) s.suffix = { collate: ca[1] }
  //   return s
  // }
  / literal_bool
  / literal_null

literal_bool
  = KW_TRUE {
      // return { type: 'bool', value: true };
      return true;
    }
  / KW_FALSE {
      // return { type: 'bool', value: false };
      return false;
    }

literal_null
  = KW_NULL {
      // return { type: 'null', value: null };
      return null;
    }

KW_TRUE     = "TRUE"i       !ident_start

KW_FALSE    = "FALSE"i      !ident_start

KW_NULL     = "NULL"i       !ident_start

like_op
  = nk:(KW_NOT __ KW_LIKE) { return nk[0] + ' ' + nk[2]; }
  / KW_LIKE

KW_NOT      = "NOT"i        !ident_start { return 'NOT'; }

KW_LIKE     = "LIKE"i       !ident_start { return 'LIKE'; }

arithmetic_op_right
  = l:(__ arithmetic_comparison_operator __ value:additive_expr !{
      return reservedMap[value.toUpperCase()]

  })+ {
      return {
        attr: l[0][1],
        value: l[0][3]
      }
    }

arithmetic_comparison_operator
  = ">=" / ">" / "<=" / "<>" / "<" / "==" / "=" / "!="

where_clause
  = KW_WHERE __ e:or_and_where_expr {
    return e;
    }

KW_WHERE    = "WHERE"i      !ident_start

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

KW_DELETE   = "DELETE"i     !ident_start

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

KW_INTO     = "INTO"i       !ident_start

replace_insert
  = KW_INSERT   { return 'insert'; }
  / KW_REPLACE  { return 'replace'; }

KW_INSERT   = "INSERT"i     !ident_start

KW_REPLACE  = "REPLACE"i    !ident_start

insert_value_clause
  = value_clause

value_clause
  = KW_VALUES __ l:value_list  {
    return l;
    }

KW_VALUES   = "VALUES"i   !ident_start

value_list
  = head:value_item tail:(__ COMMA __ value_item)* {
      return head;
    }

value_item
  = LPAREN __ l:expr_list  __ RPAREN {
      return l;
    }

LPAREN    = '('

RPAREN    = ')'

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

KW_SET      = "SET"i        !ident_start { return 'SET' }

set_list
= head:set_item tail:(__ COMMA __ set_item)* {
  let sets = [];
  if(head) {
    sets.push(head);
  }
  if(tail) {
    tail.forEach(item=>sets.push(item.pop()))
  }
  return sets;
  }

set_item
  = tbl:(ident __ DOT)? __ c:column_without_kw __ '=' __ v:additive_expr {
    let set = {
      key:{
        name:c,
        table:''
      },
      value:v
    }
    if(tbl) {
      set.key.table = tbl[0];
    }
    return set;
  }
  / tbl:(ident __ DOT)? __ c:column_without_kw __ '=' __ KW_VALUES __ LPAREN __ v:column_ref __ RPAREN {
      return { column: c, value: v, table: tbl && tbl[0], keyword: 'values' };
  }

column_ref
  = tbl:ident __ DOT __ col:column {
      return tbl + '.' + col;
    }
  / col:column {
      return col;
    }

column_without_kw
  = name:column_name {
    return name;
  }
  / quoted_ident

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

KW_UPDATE   = "UPDATE"i     !ident_start
