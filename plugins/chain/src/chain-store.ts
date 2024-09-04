import { isObject } from '@dswda/shared';

class chainStore {
  protected store: Map<unknown, any> = new Map();
  protected fullRangeOfParameters: Array<Record<string, any>> = [];
  protected shorthands: Array<unknown> = [];
  clean() {
    this.store = new Map();
  }

  mergeOptions<T>(option: T) {
    if (!this.fullRangeOfParameters.length) return option;
    return Object.assign(
      {},
      ...this.fullRangeOfParameters.filter(config => isObject(config)),
      option
    );
  }

  //  finaly param
  view() {
    // cover
  }

  config(option: object) {
    this.fullRangeOfParameters.push(option);
    return this;
  }

  extend<T>(methods: Array<T>) {
    this.shorthands = methods;
    methods.forEach(method => {
      // @ts-ignore
      this[method] = (value: any) => this.set<T>(method, value);
    });
  }

  set<T>(key: T, value: any) {
    this.store.set(key, value);
    return this;
  }
}

export default chainStore;
