import { Where } from './where';

export type SetMeta = {
  [key: string]: any;
};

export interface UpdateType {
  from: string;
  set: SetMeta;
  where?: Where;
}
