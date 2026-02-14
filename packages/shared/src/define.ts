import { Listener } from '@dswda/types';
import { isFunction } from './utils';

type ListenerTarget = Record<string, unknown>;

function defineListener<
  TObject extends ListenerTarget,
  TKey extends Extract<keyof TObject, string>
>(obj: TObject, key: TKey, notify?: Listener): void;
function defineListener<
  TObject extends ListenerTarget,
  TKey extends Extract<keyof TObject, string>
>(obj: TObject, key: TKey, val: TObject[TKey], notify?: Listener): void;
function defineListener<
  TObject extends ListenerTarget,
  TKey extends Extract<keyof TObject, string>
>(
  obj: TObject,
  key: TKey,
  valOrNotify?: TObject[TKey] | Listener,
  notify?: Listener
) {
  const hasInitialValue = arguments.length > 3;
  let val = (hasInitialValue ? valOrNotify : obj[key]) as TObject[TKey];
  const listener = (hasInitialValue ? notify : valOrNotify) as
    | Listener
    | undefined;
  const property = Object.getOwnPropertyDescriptor(obj, key);
  const getter = property && property.get;
  const setter = property && property.set;
  Object.defineProperty(obj, key, {
    enumerable: true,
    configurable: true,
    get() {
      const value = getter ? getter.call(obj) : val;
      if (listener?.get && isFunction(listener.get)) {
        listener.get(value);
      }
      return value;
    },
    set(newVal: TObject[TKey]) {
      const value = getter ? getter.call(obj) : val;
      // eslint-disable-next-line no-self-compare
      if (newVal === value || (newVal !== newVal && value !== value)) {
        return;
      }
      if (getter && !setter) return;
      if (listener?.set && isFunction(listener.set)) {
        listener.set(newVal);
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
