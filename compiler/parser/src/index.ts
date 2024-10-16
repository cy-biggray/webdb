const parser = require('../build/parser.js');
class Parser {
  parse(sql: String) {
    return parser.parse(sql);
  }
}
export default Parser;
