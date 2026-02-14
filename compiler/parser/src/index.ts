import parser from '../build/parser-mini.js';
import type {
  ParserConfig,
  ParserRuntime,
  ParserRuntimeConfig
} from './runtime-types';
export type {
  ParserConfig,
  ParserInitResult,
  ParserParseOptions,
  ParserRuntime,
  ParserRuntimeConfig,
  ParserStore
} from './runtime-types';

const parserRuntime = parser as ParserRuntime;

class Parser {
  constructor() {
    parserRuntime.parse('init config');
  }

  parse(sql: string): unknown {
    return parserRuntime.parse(sql);
  }

  config(options: ParserConfig): true {
    parserRuntime.parse('init config', { options });
    return true;
  }

  getConfig(): ParserRuntimeConfig | undefined {
    return parserRuntime.config?.();
  }

  getConfigValue(key: string): ParserConfig | undefined {
    if (key === 'options') {
      return parserRuntime.getConfigValue?.('options');
    }
    return undefined;
  }
}
export default Parser;
