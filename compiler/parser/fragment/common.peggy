



additive_expr
  = t:table_name {
    return t;
  }


table_name
  = dt:ident tail:(__ DOT __ ident)? {
    if(!tail) return dt;
    return dt+'.'+tail[3]
    }

table_value
 = dt:ident_effective tail:(__ DOT __ ident_effective)? {
  if(!tail) return dt;
  return dt + '.' + tail[3]
 }

literal
  = literal_numeric
  / literal_bool
  / literal_null
  // / literal_datetime   //todo... 暂不支持 time


literal_null
  = KW_NULL {
      return 'null';
    }


literal_bool
  = KW_TRUE {
      return true;
    }
  / KW_FALSE {
      return false;
    }


literal_numeric
  = n:number {
      return n;
    }



number
  = digits


digits
  = digits:digit+ { return digits.join(""); }

digit   = [0-9]

hexDigit
  = [0-9a-fA-F]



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


/*************************help**********************************************/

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

additive_operator
  = "+" / "-"


arithmetic_comparison_operator
  = ">=" / ">" / "<=" / "<>" / "<" / "==" / "=" / "!="


param
  = l:(':' ident_name) {
      return l[1];
    }

ident
  = name:ident_name !{ 
    return reservedMap[name.toUpperCase()] === true; 
    } {
      return name;
    }
  / name:quoted_ident {
      return name;
    }


quoted_ident
  = v:(double_quoted_ident / single_quoted_ident / backticks_quoted_ident) {
    return v
  }

quoted_ident_type
  = double_quoted_ident / single_quoted_ident / backticks_quoted_ident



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



column_ref
  = tbl:ident __ DOT __ col:column {
      return tbl + '.' + col;
    }
  / col:column {
      return col;
    }


column
  = name:column_name !{ return reservedMap[name.toUpperCase()] === true; } { return name; }
  / quoted_ident

column_name
  =  start:ident_start parts:column_part* { return start + parts.join(''); }

ident_name
  =  start:ident_start parts:ident_part* { return start + parts.join(''); }

ident_effective
 = start: [{'"]? parts:ident_part* end:['"}]? {
  if((start && !end) || (!start && end)) {
    throw new Error('ident effective parm identifier error');
   
  }
  let identName = parts.join('');
  if(!start && !end) {
    return identName;
  }
  if(start.match(/'"/)) {
    return start + identName + end;
  }
  let value = getConfigValue && getConfigValue(identName);
  if(!value) {
    return identName;
  }
  return value;
 }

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


init_config
 = 'init config' {
  return 'success!!'
 }


// dtl

column_without_kw
  = name:column_name {
    return name;
  }
  / quoted_ident

ident_name_type
  = n:ident_name {
    return n;
}

create_option_character_set_kw
  = 'CHARACTER'i __ 'SET'i {
    return 'CHARACTER SET'
}

literal_not_null
  = KW_NOT_NULL {
    return 'not null';
}


KW_NOT_NULL = "NOT NULL"i   !ident_start
KW_ADD     = "ADD"i     !ident_start { return 'ADD'; }
KW_TINYTEXT = "TINYTEXT"i !ident_start { return 'TINYTEXT'; }
KW_TEXT     = "TEXT"i     !ident_start { return 'TEXT'; }
KW_MEDIUMTEXT = "MEDIUMTEXT"i  !ident_start { return 'MEDIUMTEXT'; }
KW_LONGTEXT  = "LONGTEXT"i  !ident_start { return 'LONGTEXT'; }
KW_JSON     = "JSON"i     !ident_start { return 'JSON'; }
KW_DATE     = "DATE"i     !ident_start { return 'DATE'; }
KW_DATETIME     = "DATETIME"i     !ident_start { return 'DATETIME'; }
KW_TIME     = "TIME"i     !ident_start { return 'TIME'; }
KW_TIMESTAMP = "TIMESTAMP"i !ident_start { return 'TIMESTAMP'; }
KW_ZEROFILL = "ZEROFILL"i !ident_start { return 'ZEROFILL'; }
KW_UNSIGNED = "UNSIGNED"i !ident_start { return 'UNSIGNED'; }
KW_CHAR     = "CHAR"i     !ident_start { return 'CHAR'; }
KW_VARCHAR  = "VARCHAR"i  !ident_start { return 'VARCHAR';}
KW_NUMERIC  = "NUMERIC"i  !ident_start { return 'NUMERIC'; }
KW_DECIMAL  = "DECIMAL"i  !ident_start { return 'DECIMAL'; }
KW_INT      = "INT"i      !ident_start { return 'INT'; }
KW_INTEGER  = "INTEGER"i  !ident_start { return 'INTEGER'; }
KW_SMALLINT = "SMALLINT"i !ident_start { return 'SMALLINT'; }
KW_TINYINT  = "TINYINT"i  !ident_start { return 'TINYINT'; }
KW_BIGINT   = "BIGINT"i   !ident_start { return 'BIGINT'; }
KW_FLOAT   = "FLOAT"i   !ident_start { return 'FLOAT'; }
KW_DOUBLE   = "DOUBLE"i   !ident_start { return 'DOUBLE'; }
KW_BIT      = "BIT"i      !ident_start { return 'BIT'; }
KW_REAL     = "REAL"i   !ident_start { return 'REAL'; }
KW_INDEX   = "INDEX"i  !ident_start { return 'INDEX'; }
KW_KEY     = "KEY"i  !ident_start { return 'KEY'; }
KW_COLUMN  = "COLUMN"i  !ident_start { return 'COLUMN'; }
KW_MODIFY   = "MODIFY"i  !ident_start { return 'MODIFY'; }
KW_DEFAULT  = "DEFAULT"i    !ident_start
KW_COMMENT     = "COMMENT"i  !ident_start { return 'COMMENT'; }
KW_RENAME   = "RENAME"i     !ident_start
KW_ENUM     = "ENUM"i   !ident_start { return 'ENUM'; }


KW_VIEW           = "VIEW"i    !ident_start { return 'VIEW'; }
