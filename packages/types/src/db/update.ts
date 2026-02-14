import { Where } from './where';

/** @public */
export type SetMeta = Record<string, unknown>;

/** @public */
export interface UpdateType {
  from: string;
  set: SetMeta;
  where?: Where;
}
