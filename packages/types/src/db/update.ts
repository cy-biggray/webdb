import { Where } from './where';

/** @public */
export type SetMeta = {
  [key: string]: any;
};

/** @public */
export interface UpdateType {
  from: string;
  set: SetMeta;
  where?: Where;
}
