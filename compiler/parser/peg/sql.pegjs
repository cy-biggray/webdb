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

crud_stmt
  = union_stmt
  / update_stmt
  / replace_insert_stmt
  / insert_into_set
  / delete_stmt
  // / cmd_stmt  todo... 暂时不支持dtl


// delete语句
delete_stmt
= KW_DELETE    __
  t: table_ref_list? __
  f:from_clause __
  w:where_clause? __
  or:order_by_clause? __
  l:limit_clause? {
    return {
      from:f.from,
      where:w,
      order:or,
      limit:l
    }

  }



// insert插入语句(values)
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


insert_value_clause
  = value_clause

value_clause
  = KW_VALUES __ l:value_list  {
    return l;
    }

value_list
  = head:value_item tail:(__ COMMA __ value_item)* {
      return head;
    }

value_item
  = LPAREN __ l:expr_list  __ RPAREN {
      return l;
    }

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



// insert插入语句(set)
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



replace_insert
  = KW_INSERT   { return 'insert'; }
  / KW_REPLACE  { return 'replace'; }





// update更新
update_stmt
= KW_UPDATE    __
  t:table_ref_list __
  KW_SET       __
  l:set_list   __
  w:where_clause? __
  or:order_by_clause? __
  lc:limit_clause? {
    return {
      from: t.from || '',
      set: l || [],
      where: w,
      order:or,
      limit:lc
    }

  }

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

column_without_kw
  = name:column_name {
    return name;
  }
  / quoted_ident







// select查询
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


// group_by_clause
//   = KW_GROUP __ KW_BY __ e:expr_list {
//     return {
//       columns: e.value
//     }
//   }


where_clause
  = KW_WHERE __ e:or_and_where_expr {
    return e;
    }

from_clause
  = KW_FROM __ l:table_ref_list {
    return l;
    }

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
    return {
      name: t,
      type: op,
      on: expr || []
    }
    }

on_clause
  = KW_ON __ e:or_and_where_expr {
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


table_base
  = t:table_name __ alias:alias_clause?  {
    return {
      name: t,
      as: alias || ''
    }
    }
// todo... 暂不支持子语句
    // / name:ident_name __ LPAREN __ l:expr_list __ RPAREN __ alias:alias_clause? {
    //   return {
    //     expr: {
    //       type: 'function',
    //       name: { name: [{ type: 'default', value: name }]},
    //       args: l,
    //     },
    //     as: alias,
    //   }
    // }



table_name
  = dt:ident tail:(__ DOT __ ident)? {
    if(!tail) return dt;
    return dt+'.'+tail[3]
    }


table_value
  = dt:ident_effective tail:(__ DOT __ ident_effective)? {
    if(!tail) return dt;
    return dt + '' + tail[3];
  }

// sql field cleause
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


column_list_item
  = tbl:(ident __ DOT)? __ STAR {
      const table = tbl && tbl[0] || null;
      return {
        name:"*"
      }
      // columnList.add(`select::${table}::(.*)`);
      // return {
      //   expr: {
      //     type: 'column_ref',
      //     table: table,
      //     column: '*'
      //   },
      //   as: null
      // };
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



alias_clause
  = KW_AS ___ i:alias_ident {
     return i;
    }
  / KW_AS? __ i:ident {
    return i;
    }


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
    const obj = { field:c , type: d || 'ASC' };
    return obj;
  }


limit_clause
  = KW_LIMIT __ i1:(literal_numeric) __ tail:((COMMA / KW_OFFSET) __ literal_numeric)? {
      if(!tail) {
        return i1;
      }
      return i1+','+tail[2]
    }


number_or_param
  = literal_numeric
  / param

literal_numeric
  = n:number {
      // if (n && n.type === 'bigint') return n
      // return { type: 'number', value: n };
      return n;
    }




/**********************help**************************************/

expr
  = _expr
  // todo... 暂不支持子查询。对于前端使用者而言太复杂，上手成本太高
  //  / union_stmt


_expr
  = or_expr
  // / unary_expr  //todo...暂不支持运算符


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
  // todo... 暂不支持表达式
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
  // / in_op_right
  // / between_op_right  // todo...暂不支持between
  // / is_op_right
  / like_op_right
  // / regexp_op_right  // todo... 不支持正则

arithmetic_op_right
  // = l:(__ arithmetic_comparison_operator __ value:additive_expr !{
  = l:(__ arithmetic_comparison_operator __ value:table_value !{
      return reservedMap[value.toUpperCase()]

  })+ {
      return {
        attr: l[0][1],
        value: l[0][3]
      }
    }

any_value = value:.* {
  return value.join(',')

}

like_op_right
  // = op:like_op __ right:(literal / comparison_expr) {
  = op:like_op __ right:(literal) {
      // return { op: op, right: right };
      return {
        attr: 'like',
        value: right
      }
    }


additive_expr
  = t:table_name {
    return t;
  }
  // = head:multiplicative_expr
  //   tail:(__ additive_operator  __ multiplicative_expr)* {
  //     return createBinaryExprChain(head, tail);
  //   }

// multiplicative_expr
//   = head:unary_expr_or_primary
//     tail:(__  (multiplicative_operator / LOGIC_OPERATOR)  __ unary_expr_or_primary)* {
//       return createBinaryExprChain(head, tail)
//     }




literal_string
  = ca:("'" single_char* "'") {
      return ca[1].join('')
    }


column_ref
  = tbl:ident __ DOT __ col:column {
      return tbl + '.' + col;
    }
  / col:column {
      return col;
    }



join_op
  = KW_LEFT __ KW_OUTER? __ KW_JOIN { return 'LEFT JOIN'; }
  / KW_RIGHT __ KW_OUTER? __ KW_JOIN { return 'RIGHT JOIN'; }
  / (KW_INNER __)? KW_JOIN { return 'INNER JOIN'; }


number
  = digits


digits
  = digits:digit+ { return digits.join(""); }

digit   = [0-9]

hexDigit
  = [0-9a-fA-F]

// e
//   = e:[eE] sign:[+-]? { return e + (sign !== null ? sign: ''); }


single_char
  = [^'\\\0-\x1F\x7f]
  / escape_char

escape_char
  = "\\'"  { return "'";  }
  / '\\"'  { return '"';  }
  / "\\\\" { return "\\"; }
  / "\\/"  { return "/";  }
  / "\\b"  { return "\b"; }
  / "\\f"  { return "\f"; }
  / "\\n"  { return "\n"; }
  / "\\r"  { return "\r"; }
  / "\\t"  { return "\t"; }
  / "''"   { return "\'"; }
  / "\\u" h1:hexDigit h2:hexDigit h3:hexDigit h4:hexDigit {
      return String.fromCharCode(parseInt("0x" + h1 + h2 + h3 + h4));
    }

like_op
  = nk:(KW_NOT __ KW_LIKE) { return nk[0] + ' ' + nk[2]; }
  / KW_LIKE


KW_NULL     = "NULL"i       !ident_start
KW_TO       = "TO"i         !ident_start
KW_FALSE    = "FALSE"i      !ident_start
KW_TRUE     = "TRUE"i       !ident_start

KW_SHOW     = "SHOW"i       !ident_start
KW_DROP     = "DROP"i       !ident_start { return 'DROP'; }
KW_USE      = "USE"i        !ident_start
KW_ALTER    = "ALTER"i      !ident_start
KW_SELECT   = "SELECT"i     !ident_start
KW_UPDATE   = "UPDATE"i     !ident_start
KW_CREATE   = "CREATE"i     !ident_start
KW_DELETE   = "DELETE"i     !ident_start
KW_INSERT   = "INSERT"i     !ident_start
KW_REPLACE  = "REPLACE"i    !ident_start

KW_INTO     = "INTO"i       !ident_start
KW_FROM     = "FROM"i       !ident_start
KW_SET      = "SET"i        !ident_start { return 'SET' }

KW_AS       = "AS"i         !ident_start
KW_TABLE    = "TABLE"i      !ident_start { return 'TABLE'; }
KW_TABLES    = "TABLES"i      !ident_start { return 'TABLES'; }
KW_DATABASE = "DATABASE"i      !ident_start { return 'DATABASE'; }

KW_ON       = "ON"i       !ident_start
KW_LEFT     = "LEFT"i     !ident_start
KW_RIGHT     = "RIGHT"i     !ident_start
KW_INNER    = "INNER"i    !ident_start
KW_JOIN     = "JOIN"i     !ident_start
KW_OUTER    = "OUTER"i    !ident_start
KW_UNION    = "UNION"i    !ident_start
KW_VALUES   = "VALUES"i   !ident_start
KW_USING    = "USING"i    !ident_start

KW_WHERE    = "WHERE"i      !ident_start

KW_GROUP    = "GROUP"i      !ident_start
KW_BY       = "BY"i         !ident_start
KW_ORDER    = "ORDER"i      !ident_start
KW_HAVING   = "HAVING"i     !ident_start

KW_LIMIT    = "LIMIT"i      !ident_start
KW_OFFSET   = "OFFSET"i     !ident_start { return 'OFFSET'; }

KW_ASC      = "ASC"i        !ident_start { return 'ASC'; }
KW_DESC     = "DESC"i       !ident_start { return 'DESC'; }
KW_DESCRIBE = "DESCRIBE"i       !ident_start { return 'DESCRIBE'; }

KW_ALL      = "ALL"i        !ident_start { return 'ALL'; }
KW_DISTINCT = "DISTINCT"i   !ident_start { return 'DISTINCT';}

KW_BETWEEN  = "BETWEEN"i    !ident_start { return 'BETWEEN'; }
KW_IN       = "IN"i         !ident_start { return 'IN'; }
KW_IS       = "IS"i         !ident_start { return 'IS'; }
KW_LIKE     = "LIKE"i       !ident_start { return 'LIKE'; }
KW_RLIKE    = "RLIKE"i      !ident_start { return 'RLIKE'; }
KW_REGEXP   = "REGEXP"i     !ident_start { return 'REGEXP'; }
KW_EXISTS   = "EXISTS"i     !ident_start { return 'EXISTS'; }

KW_NOT      = "NOT"i        !ident_start { return 'NOT'; }
KW_AND      = "AND"i        !ident_start { return 'AND'; }
KW_OR       = "OR"i         !ident_start { return 'OR'; }

// inner fn
KW_COUNT    = "COUNT"i      !ident_start { return 'COUNT'; }
KW_MAX      = "MAX"i        !ident_start { return 'MAX'; }
KW_MIN      = "MIN"i        !ident_start { return 'MIN'; }
KW_SUM      = "SUM"i        !ident_start { return 'SUM'; }
KW_AVG      = "AVG"i        !ident_start { return 'AVG'; }


KW_WHEN     = "WHEN"i       !ident_start




KW_RETURN = 'return'i
KW_ASSIGN = ':='
KW_ASSIGIN_EQUAL = '='





/***********************************base*****************************************************/

literal
  = literal_numeric
  // / b:'BINARY'i? __ s:literal_string ca:(__ collate_expr)? {
  //   if (b) s.prefix = b.toLowerCase()
  //   if (ca) s.suffix = { collate: ca[1] }
  //   return s
  // }
  / literal_bool
  / literal_null
  // / literal_datetime   //todo... 暂不支持 time


literal_null
  = KW_NULL {
      // return { type: 'null', value: null };
      return null;
    }



literal_bool
  = KW_TRUE {
      // return { type: 'bool', value: true };
      return true;
    }
  / KW_FALSE {
      // return { type: 'bool', value: false };
      return false;
    }


additive_operator
  = "+" / "-"


arithmetic_comparison_operator
  = ">=" / ">" / "<=" / "<>" / "<" / "==" / "=" / "!="


param
  = l:(':' ident_name) {
      // return { type: 'param', value: l[1] };
      return l[1];
    }

ident
  = name:ident_name !{ return reservedMap[name.toUpperCase()] === true; } {
      return name;
    }
  / name:quoted_ident {
      return name;
    }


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

column
  = name:column_name !{ return reservedMap[name.toUpperCase()] === true; } { return name; }
  / quoted_ident

column_name
  =  start:ident_start parts:column_part* { return start + parts.join(''); }

ident_name
  =  start:ident_start parts:ident_part* { return start + parts.join(''); }

ident_effective
 = start: ['"]? parts:ident_part* end:['"]? {
  if((start && !end) || (!start && end)) {
    start = '"';
    end = '"';
  }
  if(!start && !end) {
    start = '';
    end = '';
  }
  return start + parts.join('') + end;
 }

any_party = [A-Za-z0-9_:]

ident_start = [A-Za-z_]

ident_part  = [A-Za-z0-9_]

column_part  = [A-Za-z0-9_:]


comment
  = block_comment
  / line_comment
  / pound_sign_comment

block_comment
  = "/*" (!"*/" char)* "*/"



line_comment
  = "--" (!EOL char)*

pound_sign_comment
  = "#" (!EOL char)*


__
  = (whitespace / comment)*

___
  = (whitespace / comment)+

char = .
EOL
  = EOF
  / [\n\r]+

EOF = !.


whitespace =
  [ \t\n\r]

DOT       = '.'
COMMA     = ','
STAR      = '*'
LPAREN    = '('
RPAREN    = ')'

LBRAKE    = '['
RBRAKE    = ']'

SEMICOLON = ';'

OPERATOR_CONCATENATION = '||'
OPERATOR_AND = '&&'
LOGIC_OPERATOR = OPERATOR_CONCATENATION / OPERATOR_AND
