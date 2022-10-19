import { isObject } from '@webdb/shared';
import { UseModel } from './enum';
import { DEFAULT_STORE } from '../builtInStore';
import { DbConfig } from '../constructor';
import { noop } from '../utils';

export class CommonConfig {
  private static baseConfig: DbConfig = {
    catchCount: 5, // 缓存store数量
    errHandler: noop, // 全局异常捕获器
    warnHandler: noop,
    model: UseModel.NORMAL, // 默认process使用模式
    storeType: DEFAULT_STORE // 默认storeType
  };

  static get config(): DbConfig {
    return this.baseConfig;
  }

  static set(config: DbConfig) {
    if (!isObject(config)) return;
    this.baseConfig = Object.assign(this.baseConfig, config || {}, {});
  }
}
