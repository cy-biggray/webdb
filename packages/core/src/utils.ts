import { isString } from '@webdb/shared';

export const SUPPORT_WORER = typeof Worker !== 'undefined';

/**
 * 前提是必须经过校验的。
 * @param data
 * @returns
 */
export function isSql(data: any) {
  if (!isString(data)) return false;
  return /^(\s*(select|update|insert|delete|create|alter|drop|grant|revoke)\s+)/i.test(
    data
  );
}

// eslint-disable-next-line @typescript-eslint/no-empty-function
export const noop = (...pm: any) => pm;
