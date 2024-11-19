import {
  KW_LIMIT,
  __,
  literal_numeric,
  COMMA,
  KW_OFFSET
  } from '../common.peggy';


limit_clause
  = KW_LIMIT __ i1:(literal_numeric) __ tail:((COMMA / KW_OFFSET) __ literal_numeric)? {
      if(!tail) {
        return i1;
      }
      return i1+','+tail[2]
    }
