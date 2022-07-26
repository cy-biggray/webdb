import { Noop, isArray, compose } from '@webdb/shared';
export const createMiddleware = (app: any) => {
  const { _context } = app;
  if (!_context) return Noop;
  const { middles } = _context;
  if (!isArray(middles)) return Noop;
  return (_context.middleware = compose(middles));
};

export const SUPPORT_WORER = typeof Worker !== 'undefined';

export const noop = () => {};
