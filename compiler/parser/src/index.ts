const parser = require('../build/parser.js');
class Parser {
  parse(sql: string) {
    return parser.parse(sql);
  }
}
export default Parser;
