import {
  __,
  KW_CREATE,
  KW_DATABASE,
  ident_name_type,
  backticks_quoted_ident,
  DOT,
  KW_DEFAULT,
  KW_ASSIGIN_EQUAL,
  quoted_ident_type,
  create_option_character_set_kw,
  KW_TABLE,
  table_name,
  LPAREN,
  COMMA,
  RPAREN,
  column_without_kw,
  ident_start,
  ident_name,
  literal_not_null,
  literal_null,
  KW_ENUM
  } from '../common.peggy';
import { default_expr } from '../resource/expr.peggy';
import { value_item } from './insert.peggy'; 

create_stmt
  = create_table_stmt
  / create_db_stmt


create_db_stmt
  = a:KW_CREATE __
    k:KW_DATABASE __
    t:proc_func_name __
    c:create_db_definition? {
        return {
            type: "createDatabase",
            name: t,
            definition: c
        }
    }


proc_func_name
  = dt:(ident_name / backticks_quoted_ident) tail:(__ DOT __ ((ident_name / backticks_quoted_ident)))? {
    return dt;
    }

create_db_definition
  = head:create_option_character_set tail:(__ create_option_character_set)* {
    let list = [];
    if(head) {
        list.push(head);
    }
    if(!tail) {
        return list;
    }
    for (let index = 0; index < tail.length; index++) {
        const arr = tail[index];
        if(!arr || !Array.isArray(arr)) {
          continue;
        }
        list.push(arr[1])
    }
    return list;
  }


create_option_character_set
  = kw:KW_DEFAULT? __ t:(create_option_character_set_kw / 'CHARSET'i / 'COLLATE'i) __ s:(KW_ASSIGIN_EQUAL)? __ v:ident_without_kw_type {
    let keyword = kw && `${kw[0].toLowerCase()} ${t.toLowerCase()}` || t.toLowerCase();
    let defaultKeyword = false;
    if(keyword.startsWith('default ')) {
        keyword = keyword.replace(/^default /,'');
        defaultKeyword = true;
    }
    return {
      keyword,
      op: s,
      value: v,
      defaultKeyword
    }
  }

ident_without_kw_type
  = ident_name_type / quoted_ident_type


create_table_stmt
  = a:KW_CREATE __
    KW_TABLE __
    t:table_name __
    c:create_table_definition? __  {
      let table = {
          name: t,
          fields: [],
          primaryKey: '',
          auto: false
      }
      if(!c) {
        return table;
      }
      for (let index = 0; index < c.length; index++) {
        const field = c[index];
        if(field['primaryKey']) {
            table['primaryKey'] = true;
        }
        if(field['autoIncrement']) {
            table['autoIncrement'] = true;
        }
        table.fields.push(field);
      }
      return table;
        
    
    }

create_table_definition
  = LPAREN __ head:create_definition tail:(__ COMMA __ create_definition)* __ RPAREN {
    let fields = [];
    if(head) {
        fields.push(head);
    }
    if(!tail) {
      return fields;
    }

    for (let index = 0; index < tail.length; index++) {
        const arr = tail[index];
        if(!arr) continue;
        let value = arr[3];
        if(!value) continue;
        fields.push(value);
    }
    return fields;
  }


create_definition
  = create_column_definition

create_column_definition
  = c:column_without_kw __
    d:data_type? __
    cdo:column_definition_opt_list? {
      if(!cdo) {
        cdo = {};
      }
      return {
        name: c,
        type: d,
        autoIncrement: !!cdo['auto_increment'],
        unique: !!cdo['unique key'],
        primaryKey: !!cdo['primary key'],
        notNull: !!cdo['not null']
      }
 
    }

column_definition_opt_list
  = head:column_definition_opt __ tail:(__ column_definition_opt)* {
    let columnDefinition = {};
    if(head) {
      columnDefinition[head] = head;
    }
    if(!tail) {
      return columnDefinition;
    }
    for (let index = 0; index < tail.length; index++) {
      const arr = tail[index];
      if(!arr) continue;
      let defi = arr[1];
      if(!defi) continue;
      columnDefinition[defi] = defi;
    }
    return columnDefinition;
  }

column_definition_opt
  = n:(literal_not_null / literal_null) {
    return n;
  }
  / d:default_expr {
    return d;
  }
  / a:('AUTO_INCREMENT'i / 'AUTOINCREMENT'i) {
    return a.toLowerCase();
  }
  / 'UNIQUE'i __ k:('KEY'i)? {
    const sql = ['unique']
    if (k) sql.push(k);
    return sql.join(' ').toLowerCase('');
  }
  / p:('PRIMARY'i)? __ 'KEY'i {
    const sql = [];
    if (p) sql.push('primary');
    sql.push('key');
    return sql.join(' ').toLowerCase('');
  }

data_type
  = primary_type
  / o:'object'i  {return o.toLowerCase()}
  / a:'array'i {return a.toLowerCase()}
  / d:'date'i {return d.toLowerCase()}
  / blob_type
  / f:'file'i {return f.toLowerCase()}
  / arr:'arraybuffer'i {return arr.toLowerCase()}
  / td:'typedarray'i {return td.toLowerCase()}
  / dv:'dataview'i {return dv.toLowerCase()}
  / m:'map'i {return m.toLowerCase()}
  / s:'set'i {return s.toLowerCase()}


primary_type
  = 'number'i
  / 'string'i
  / 'boolean'i
  / 'undefined'i
  / 'null'i
  / 'symbol'i
  / 'bigint'i

blob_type
  = 'blob'i { return 'blob' }

enum_type
  = t:KW_ENUM __ e:value_item {
    return {
      dataType: t,
      expr: e
    }
  }

