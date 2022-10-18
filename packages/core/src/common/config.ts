// 一个全局配置项

import { errHandle, warnHandle } from '@webdb/shared';
import { UseModel } from './enum';
import { DEFAULT_STORE } from '../builtInStore';
export const globlaCommonConfig = {
  catchCount: 5, // 缓存store数量
  errHandler: errHandle, // 全局异常捕获器
  warnHandle: warnHandle,
  model: UseModel.NORMAL, // 默认process使用模式
  storeType: DEFAULT_STORE // 默认storeType
};
