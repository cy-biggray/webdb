import { AbstractDB, BuiltInStore } from '@dswda/types';

export const DEFAULT_STORE = BuiltInStore.INDEXED_DB as string;

class StoreType {
  type: Map<string, AbstractDB> = new Map();
  active = DEFAULT_STORE;

  // 加载内置的store
  loadBuiltInStore(store: Record<string, AbstractDB>) {
    for (const name in store) {
      this.type.set(name, store[name]);
    }
  }

  has(name: string) {
    return this.type.has(name);
  }

  del(name: string) {
    // 修复：如果不存在则返回 false
    if (!this.type.has(name)) return false;
    this.type.delete(name);
    return true;
  }

  set(key: string, store: AbstractDB) {
    this.type.set(key, store);
  }

  setActive(name: string) {
    if (!this.has(name)) {
      return false;
    }
    this.active = name;
  }

  toArray() {
    const arr: Array<string> = [];
    if (!this.type.size) return arr;
    for (const [key] of this.type) {
      arr.push(key);
    }
    return arr;
  }

  get(name: string = this.active) {
    if (!name) return null;
    return this.type.get(name);
  }

  list() {
    return this.toArray();
  }
}

let active: StoreType | null;

function Create() {
  if (active) {
    return active;
  }
  active = new StoreType();
  return active;
}

export { StoreType as StoreTypeConstructor };

export default Create();
