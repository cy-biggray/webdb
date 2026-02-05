import { AbstractDB, BuiltInStore } from '@dswda/types';

export const DEFAULT_STORE = BuiltInStore.INDEXED_DB as string;

class StoreType {
  type: Map<string, AbstractDB> = new Map();
  active = DEFAULT_STORE;

  // 加载内置的store
  loadBuiltInStore(store: Record<string, AbstractDB>): void {
    for (const name in store) {
      this.type.set(name, store[name]);
    }
  }

  has(name: string): boolean {
    return this.type.has(name);
  }

  del(name: string): boolean {
    // 修复：如果不存在则返回 false
    if (!this.type.has(name)) return false;
    this.type.delete(name);
    return true;
  }

  set(key: string, store: AbstractDB): void {
    this.type.set(key, store);
  }

  setActive(name: string): boolean {
    if (!this.has(name)) {
      return false;
    }
    this.active = name;
    return true;
  }

  toArray(): string[] {
    return Array.from(this.type.keys());
  }

  get(name: string = this.active): AbstractDB | undefined | null {
    if (!name) return null;
    return this.type.get(name);
  }

  list(): string[] {
    return this.toArray();
  }
}

let active: StoreType | null;

function Create(): StoreType {
  if (active) {
    return active;
  }
  active = new StoreType();
  return active;
}

export { StoreType as StoreTypeConstructor };

export default Create();
