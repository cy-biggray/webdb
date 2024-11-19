declare class Parser {
  constructor();
  parse(sql: string): any;
  config(options: ParserConfig): boolean;
  getConfig(): any;
  getConfigValue(key: string): any;
}
export default Parser;

export declare type ParserConfig = {
  store: Function | Object;
};

export {};
