import { DB } from '@webdb/core';
export const errHandle = (
  info: any,
  active?: DB | undefined,
  type?: string
): void => {
  // eslint-disable-next-line no-unreachable
  // console[type!](info);
};
export const warnHandle = (
  info: any,
  active: DB | undefined,
  type?: string
): void => {
  // eslint-disable-next-line no-unreachable
  console[type!](info);
};
