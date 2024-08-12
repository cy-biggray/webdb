import { DB } from '@webdb/core';
export function errHandle(
  info: any,
  active?: DB | undefined,
  type?: string
): void {
  // eslint-disable-next-line no-unreachable
  // console[type!](info);
}
export function warnHandle(
  info: any,
  active: DB | undefined,
  type?: string
): void {
  // eslint-disable-next-line no-unreachable
  console[type!](info);
}
