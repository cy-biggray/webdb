import { Constructor } from '@dswda/core';
import { ExtractValue, collectionMethod, API } from '@dswda/types';
import type { DswdaChain } from '.';
import { ChainMethod, startMethod, updateStartMethods } from './registry';
import { def, hasOwn, warnHandle } from '@dswda/shared';

/** @internal */
export const nativeAttribute = ['name', 'length', 'constructor', 'prototype'];

/** @internal */
export const nativeAttributeMap = new Map();
nativeAttribute.forEach(name => nativeAttributeMap.set(name, name));

enum ChainMemberConfigType {
  NORMAL = 'normal',
  STATIC = 'static'
}
enum ChainMemberConfigMember {
  FUNCTION = 'function',
  MEMBER = 'member',
  OTHER = 'other'
}

type ChainMemberConfigValue = {
  type: ChainMemberConfigType;
  value: ExtractValue<DswdaChain>;
  memberType: ChainMemberConfigMember;
};

class Proxy {
  private Control: Constructor;
  private chain: DswdaChain | null = null;
  chainMember: Map<string, ChainMemberConfigValue> = new Map();
  constructor(Control: Constructor, public options = {}) {
    this.Control = Control;
  }

  loadControl(api: API, plugins: ChainMethod) {
    // if (!this.Control) return this.chain;
    updateStartMethods(plugins);
    this.chain = new this.Control(api) as DswdaChain;
    return this.chain;
  }

  mergeMember(db: API) {
    if (!this.chainMember.size) return this;
    if (!this.Control) {
      warnHandle('Controller not found');
      return this;
    }
    // @ts-ignore : def iterator
    for (const memberName of db) {
      if (this.chainMember.has(memberName)) {
        warnHandle(
          `The member of chain conflicts with the member of db. member:${memberName}, type:${
            this.chainMember.get(memberName)!.type
          }`
        );
        continue;
      }
      if (!hasOwn(startMethod, memberName)) {
        def(
          this.Control.prototype,
          memberName,
          db[memberName as collectionMethod]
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

  initNormalMember(Control: Constructor) {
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
          memberType: ChainMemberConfigMember.FUNCTION
        });
      } else {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMember.MEMBER
        });
      }
    }
  }

  initStaticMember(Control: Constructor) {
    for (const memberName of Object.getOwnPropertyNames(Control)) {
      if (nativeAttributeMap.has(memberName)) continue;
      const desc = Object.getOwnPropertyDescriptor(Control, memberName);
      if (!desc) continue;
      if (typeof desc.value === 'function') {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMember.FUNCTION
        });
      } else {
        this.chainMember.set(memberName, {
          type: ChainMemberConfigType.NORMAL,
          value: desc.value,
          memberType: ChainMemberConfigMember.MEMBER
        });
      }
    }
  }
}

/** @public */
export function createProxy(Chain: Constructor) {
  let plugins: ChainMethod = {};

  class ProxyInstance {
    static useChain(name: string, plugin: Constructor) {
      plugins[name] = plugin;
      return ProxyInstance;
    }

    static start(api: API) {
      const proxy = new Proxy(Chain);
      const chain = proxy
        .initChainMember()
        .mergeMember(api)
        .loadControl(api, plugins);
      plugins = {};
      return chain;
    }
  }
  return ProxyInstance;
}

/** @public */
export type ProxyInstanceExtraUse = ReturnType<typeof createProxy>['useChain'];

export default Proxy;
