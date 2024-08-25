import { isObject } from '@dswda/shared';
import { UseModel } from './enum';
import { DefaultStore } from '../builtInStore';
import { DatabaseConfig } from '../constructor';
import { noop } from '../utils';

export class CommonConfig {
  private static baseConfig: DatabaseConfig = {
    catchCount: 5, // 缓存store数量
    errHandler: noop, // 全局异常捕获器
    warnHandler: noop,
    model: UseModel.NORMAL, // 默认process使用模式
    // model: UseModel.WORKER, // 默认process使用模式
    storeType: DefaultStore // 默认storeType
  };

  static get config(): DatabaseConfig {
    return this.baseConfig;
  }

  static set(config: DatabaseConfig) {
    if (!isObject(config)) return;
    this.baseConfig = Object.assign(this.baseConfig, config || {}, {});
  }
}
