import parser from '../build/parser-mini.js';

export type ParserConfig = {
  store: Function | Object;
};
class Parser {
  constructor() {
    parser.parse('init configt');
  }

  parse(sql: string) {
    return parser.parse(sql);
  }

  config(options: ParserConfig) {
    parser.parse('init config', { options });
    return true;
  }

  getConfig() {
    // @ts-ignore
    return parser.config();
  }

  getConfigValue(key: string) {
    // @ts-ignore
    return parser.getConfigValue(key);
  }
}
export default Parser;
