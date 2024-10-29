import {
  AbstractDB,
  AcceptType,
  DataBase,
  DeleteType,
  InsertType,
  queryOptions,
  UpdateType
} from '@dswda/types';
import { promise, promiseResolve } from '@dswda/shared';

// 是否需要将localdb做结构化？
// https://github.com/knadh/localStorageDB
class LocalStore implements AbstractDB {
  accept: AcceptType = AcceptType.NORMAL;
  delDB(name: string): Promise<any> {
    throw new Error('Method not implemented.');
  }

  createDB(qry: any): Promise<any> {
    throw new Error('Method not implemented.');
  }

  openDb(name: string, version: number): Promise<any> {
    throw new Error('Method not implemented.');
  }

  initDB(qry: DataBase): Promise<any> {
    throw new Error('Method not implemented.');
  }

  select(qry: queryOptions | string): Promise<any> {
    throw new Error('Method not implemented.');
  }

  insert(qry: InsertType): Promise<any> {
    throw new Error('Method not implemented.');
  }

  update(qry: UpdateType): Promise<any> {
    throw new Error('Method not implemented.');
  }

  del(qry: DeleteType): Promise<any> {
    throw new Error('Method not implemented.');
  }

  isSupportMethod(name: string): boolean {
    throw new Error('Method not implemented.');
  }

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

let active: LocalStore | null = null;

function Create() {
  if (active) {
    return active;
  }
  active = new LocalStore();
  return active;
}
export default Create();

export { LocalStore };
