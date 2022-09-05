start
    = select:select wss fields:columu+  wss from wss table:table wss ';' {
      return {
         type:select.toLocaleLowerCase(),
         field:fields,
         table:table.join('')
         
        }
    }

select 
     = 'select'i

field
    = columu+

columu
     = ident_part+ 
     / ','  ident_part+ 
     
      
      
 columnsd
        = columu  ','
         

from 
   = 'from'i
   
table 'table'
    =  ident_part+ 
     

ident_part 'ident_part'
        = [a-zA-Z0-9] 

ws 
 = [ \t\r\n]
 
 wss = ws*
    
 
    

sss 
  = funColumn:( ',' a:[a-z]+  "("  b:[a-z]+  ")"   {
    
       return {
          type:'fn',
          value:a
       }
    })




/******************parse select************* */

    
start
= select:select wss fields:(columu:columu)+  wss from wss table:table wss ';' {
  return {
     type:select.toLocaleLowerCase(),
     field:fields,
     table:table
     
    }
}

select 
 = 'select'i

field
= columu+

columu
 =columu: ident_part {
   return {
      type:'normal',
      value:columu
   }
 }
 / columnItem: (',' ident_part) {
         return {
           type:'normal',
           value:columnItem.join('').slice(1)
         }
         
         }
 
/  funColumn:( ',' a:[a-z]+  "("  b:[a-z]+  ")"   {

   return {
      type:'fn',
      value:a
   }
})
 
    

from 
= 'from'i

table 'table'
=  ident_part
 

ident_part 
    = ident_part: [a-zA-Z0-9]+ { return ident_part.join('')}

ws 
= [ \t\r\n]

wss = ws*





