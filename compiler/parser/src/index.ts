import parser from '../build/parser-mini.js';
class Parser {
  parse(sql: string) {
    return parser.parse(sql);
  }
}
export default Parser;
