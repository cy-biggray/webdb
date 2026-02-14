import parser from '../build/parser-mini.js';

type ParserStore = object | ((...args: Array<unknown>) => unknown);
export type ParserConfig = {
  store: ParserStore;
};

type ParserRuntime = {
  parse: (sql: string, options?: { options: ParserConfig }) => unknown;
  config?: () => unknown;
  getConfigValue?: (key: string) => unknown;
};

const parserRuntime = parser as ParserRuntime;

class Parser {
  constructor() {
    parserRuntime.parse('init config');
  }

  parse(sql: string) {
    return parserRuntime.parse(sql);
  }

  config(options: ParserConfig) {
    parserRuntime.parse('init config', { options });
    return true;
  }

  getConfig() {
    return parserRuntime.config?.();
  }

  getConfigValue(key: string) {
    return parserRuntime.getConfigValue?.(key);
  }
}
export default Parser;
