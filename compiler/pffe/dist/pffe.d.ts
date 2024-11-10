import { ast } from 'peggy';
import { Location as Location_2 } from 'peggy';

export declare type Assert = {
  dependencies: Array<Dependence>;
  dependenciesMap: Map<string, number>;
  code: string;
  grammer: ast.Grammar;
  filePath: string;
  path: string;
  parent: Array<DependenceParent> | null;
  mapping?: Map<string, any>;
  ruleCode: Map<string, AssertyRuleCode> | null;
  importDepNeedCodeMap?: ImportDepNeedCodeMapType;
};

export declare type AssertNeedCodeMap = Map<string, AssertyRuleCode>;

export declare type AssertyRuleCode = {
  code: string;
  isBaseType: boolean;
  ruleName: string;
  dependenceRule: Map<string, string>;
};

export declare type Code = string;

export declare type Dependence = {
  id: number;
  path: string;
  modulePath: string;
  moduleIndex?: number;
  moduleAbsolutePath: string;
  location: {
    start: Location_2;
    end: Location_2;
  };
  whatMap: DependenceWhatMap;
  what: Array<DependenceWhat>;
  parent?: Array<DependenceParent>;
};

export declare type DependenceParent = {
  index: number;
  import: Array<DependenceWhat>;
  parentPath: string;
};

export declare type DependenceWhat = {
  binding: string;
  type: DependenceWhatType;
};

export declare type DependenceWhatMap = Map<string, Array<DependenceWhatType>>;

export declare enum DependenceWhatType {
  DEFAULT = 'default',
  BINDING = 'binding'
}

export declare type Grammer = {
  grammer: ast.Grammar;
  code: Code;
};

export declare type Graph = Array<Assert>;

export declare type ImportDepNeedCodeMapType = Map<
  string,
  AssertNeedCodeMap | null
>;

export declare type Options = {
  inputFile: string;
  outputFile: string;
  extensions?: Array<string> | string;
  filter?: Array<string> | string;
  treeshake?: boolean;
};

export declare type QueueInfo = {
  index: number;
};

export declare function traverse(
  filePath: string,
  code: string,
  options: Record<string, Function>,
  args?: Record<string, any>
): ast.Grammar;

export declare interface VisitorRule extends ast.Rule {
  code?: string;
  isBaseType?: boolean;
  dependenceRule?: Map<string, string>;
}

export {};
