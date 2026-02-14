// 运行时包装层的最小合同放在源码侧，避免在生成链开始前依赖 build 目录中的声明文件。
export type ParserStore =
  | Record<string, unknown>
  | ((...args: Array<unknown>) => unknown);

export type ParserConfig = {
  store: ParserStore;
};

export type ParserRuntimeConfig = {
  options: ParserConfig;
};

export type ParserParseOptions = {
  options: ParserConfig;
};

export type ParserInitResult = 'success!!';

export interface ParserRuntime {
  parse(sql: 'init config', options?: ParserParseOptions): ParserInitResult;
  parse(sql: string, options?: ParserParseOptions): unknown;
  config?: () => ParserRuntimeConfig | undefined;
  getConfigValue?(key: 'options'): ParserConfig | undefined;
  getConfigValue?(key: string): unknown;
}
