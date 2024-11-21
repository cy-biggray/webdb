import { Listener } from '@dswda/types';
import { isFunction } from './utils';

function defineListener(obj: Object, key: string, val: any, notify: Listener) {
  const property = Object.getOwnPropertyDescriptor(obj, key);
  const getter = property && property.get;
  const setter = property && property.set;
  if ((!getter || setter) && arguments.length === 2) {
    // @ts-ignore
    val = obj[key];
  }
  Object.defineProperty(obj, key, {
    enumerable: true,
    configurable: true,
    get() {
      const value = getter ? getter.call(obj) : val;
      if (notify && notify.get && isFunction(notify.get)) {
        notify.get(value);
      }
      return value;
    },
    set(newVal: boolean) {
      const value = getter ? getter.call(obj) : val;
      // eslint-disable-next-line no-self-compare
      if (newVal === value || (newVal !== newVal && value !== value)) {
        // eslint-disable-next-line no-useless-return
        return;
      }
      if (getter && !setter) return;
      if (notify && notify.set && isFunction(notify.set)) {
        notify.set(newVal);
      }
      if (setter) {
        setter.call(obj, newVal);
      } else {
        val = newVal;
      }
      return val;
    }
  });
}

export { defineListener };
