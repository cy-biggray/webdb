import { KVDB } from '@dswda/types';
import { promise, promiseResolve } from '@dswda/shared';

// 是否需要将localdb做结构化？
// https://github.com/knadh/localStorageDB
// export default class LocalDB extends AbstractKVDB {
export default class LocalDB implements KVDB {
  readonly name = 'localdb';
  readonly list = ['get', 'set', 'clear'];

  get(name: string) {
    return promise((res, rej) => {
      try {
        res!(localStorage.getItem(name));
      } catch (error) {
        rej!(error);
      }
    });
  }

  set(k: string, v: any): Promise<any> {
    // debugger;
    try {
      localStorage.setItem(k, v);
      return promiseResolve(true);
    } catch (error) {
      throw new Error(error as string);
    }
  }

  suppoerMethods() {
    return this.list;
  }

  clear(): void {
    localStorage.clear();
  }

  existMethod(name: string): boolean {
    if (!name) return false;
    return this.list.indexOf(name) > -1;
  }
}
