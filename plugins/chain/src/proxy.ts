import { APP, Constructor } from '@dswda/core';
import {
  ExtractKey,
  ExtractValue,
  collectionMethodNames,
  AbstractDatabaseOptional
} from '@dswda/types';
import { ChainMethod, DswdaChain, startMethod, updateStartMethods } from '.';
import { def, hasOwn } from '@dswda/shared';

export const nativeAttribute = ['name', 'length', 'constructor', 'prototype'];
export const nativeAttributeMap = new Map();
nativeAttribute.forEach(name => nativeAttributeMap.set(name, name));

export type ProxyOptions = {
  handler?: () => void;
};

enum ChainMemberConfigType {
  NORMAL = 'normal',
  STATIC = 'static'
}
enum ChainMemberConfigMemberType {
  FUNCTION = 'function',
  MEMBER = 'member',
  OTHER = 'other'
}

type ChainMemberConfigValue = {
  type: ChainMemberConfigType;
  value: ExtractValue<DswdaChain>;
  memberType: ChainMemberConfigMemberType;
};
export type ChainMemberConfig = {
  [key in ExtractKey<DswdaChain>]: ChainMemberConfigValue;
};

class Proxy {
  private Control: Constructor<object> | null = null;
  private chain: DswdaChain | null = null;
  chainMember: Map<string, ChainMemberConfigValue> = new Map();
  constructor(Control: Constructor<object>, public options = {}) {
    this.Control = Control;
  }

  loadControl(db: AbstractDatabaseOptional, plugins: ChainMethod) {
    if (!this.Control) return this;
    updateStartMethods(plugins);
    this.chain = new this.Control() as DswdaChain;
    this.chain.dbManager.setDB(db);
    return this.chain;
  }

  mergeMember(db: AbstractDatabaseOptional) {
    if (!this.chainMember.size) return this;
    if (!this.Control) {
      console.warn(`Controller not found`);
      return this;
    }
    // @ts-ignore : def iterator
    for (const memberName of db) {
      if (this.chainMember.has(memberName)) {
        console.warn(`
          The member of chain conflicts with the member of db. Procedure,member:${memberName},member type:${
          this.chainMember.get(memberName)!.type
        }`);
        continue;
      }
      if (!hasOwn(startMethod, memberName)) {
        def(
          this.Control.prototype,
          memberName,
          db[memberName as collectionMethodNames]
        );
      }
    }
    return this;
  }

  initChainMember() {
    if (!this.Control) return this;
    this.initNormalMember(this.Control);
    this.initStaticMember(this.Control);
    return this;
  }

  initNormalMember(Control: Constructor<object>) {
    for (const memberName of Object.getOwnPropertyNames(Control.prototype)) {
      if (nativeAttributeMap.has(memberName)) continue;
      const desc = Object.getOwnPropertyDescriptor(
        Control.prototype,
        memberName
      );
      if (!desc) continue;
      if (typeof desc.value === 'function') {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMemberType.FUNCTION
        });
      } else {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMemberType.MEMBER
        });
      }
    }
  }

  initStaticMember(Control: Constructor<object>) {
    for (const memberName of Object.getOwnPropertyNames(Control)) {
      if (nativeAttributeMap.has(memberName)) continue;
      const desc = Object.getOwnPropertyDescriptor(Control, memberName);
      if (!desc) continue;
      if (typeof desc.value === 'function') {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMemberType.FUNCTION
        });
      } else {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMemberType.MEMBER
        });
      }
    }
  }
}

export type ProxyInstanceExtraUse = (
  name: string,
  plugin: Constructor<object>
) => void;

export type ProxyInstanceExtra = {
  useChain: ProxyInstanceExtraUse;
};

export type ProxyInstance = ((
  control: APP<AbstractDatabaseOptional>
) => DswdaChain) &
  ProxyInstanceExtra;

export function createProxy(Chain: Constructor<object>) {
  let plugins: ChainMethod = {};
  function proxyInstanceUseHandler(name: string, plugin: Constructor<object>) {
    plugins[name] = plugin;
  }

  const ProxyInstance: ProxyInstance = function (
    control: APP<AbstractDatabaseOptional>
  ): DswdaChain {
    // if (!(this instanceof ProxyInstance)) {
    //   throw new Error('chain must be new');
    // }
    const proxy = new Proxy(Chain);
    const db = control.start();
    const chain = proxy
      .initChainMember()
      .mergeMember(db)
      .loadControl(db, plugins);
    plugins = {};
    return chain as DswdaChain;
  } as ProxyInstance;
  def(ProxyInstance, 'useChain', proxyInstanceUseHandler);
  return ProxyInstance;
}
export default Proxy;
