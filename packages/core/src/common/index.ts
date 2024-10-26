import { ParameterReturnType } from './enum';
export * from './config';
export * from './enum';

export type ReturnOptions<T> = {
  type: ParameterReturnType;
  data?: T;
  message?: string;
};
