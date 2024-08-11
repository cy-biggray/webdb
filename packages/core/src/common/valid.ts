import { ParameterReturnType } from './enum';

export type FieldMeta = {
  alias?: string;
  value?: string;
};

export type ReturnOptions<T> = {
  type: ParameterReturnType;
  data?: T;
  message?: string;
};
