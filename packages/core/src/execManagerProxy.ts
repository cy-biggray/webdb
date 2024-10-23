import { AbstractDatabaseOptional } from '@dswda/types';
import { warn } from './warning';
export const executeProxyHandle = {
  get(target: AbstractDatabaseOptional, key: string, receiver: any) {
    if (key === '_qryApp') return {};
    return Reflect.get(target, key, receiver);
  },
  set(
    target: AbstractDatabaseOptional,
    key: keyof AbstractDatabaseOptional,
    value: any
  ) {
    __DEV__ && target[key]
      ? warn(`${key} Cannot be modfiend to ${value}`)
      : warn(`cannot customize methods`);
    return false;
  },
  has() {
    return true;
  }
};
