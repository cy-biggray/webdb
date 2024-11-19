
import {
  KW_AS,
  ___,
  ident,
  __,
  ident_name,
  quoted_ident
  } from '../common.peggy';
  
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

