import { getLength, hasOwn, promise, resultCB } from '@dswda/shared';
import {
  JoinType,
  RequestParameterReturnType,
  resultCollectType,
  ResultType,
  UpdateType
} from '@dswda/types';
import { checkUpdateOption } from '../help';
import TemporaryTableManage from './TemporaryTableManage';
import { PromiseSettledResult } from '@dswda/collection';
import { CustomCursorValue, WhereManager } from './where';
import { WhereRaw } from './where/help';
import Core from '../core';
import { CursorCallBackValue } from '../core/DatabaseFactory';

function collectionResult(
  this: resultCollectType,
  result: Array<PromiseSettledResult<any>>
) {
  this.data.result = [];
  if (!getLength(result)) {
    this.success();
    return;
  }
  const firstData = result[0];
  if (!hasOwn(firstData, 'status') && !hasOwn(firstData, 'value')) {
    // process select all
    this.data.result = result;
    this.success();
    return;
  }

  // process select
  for (let i = 0; i < result.length; i++) {
    const item = result[i];
    switch (item.status) {
      case 'fulfilled':
        this.data.result.push(...(item.value || []));
        break;
      case 'rejected':
        // todo...是否需要判断,因为一个数组可能错误不一样
        this.data.result = [];
        this.error(item.reason);
        return;
      default:
        this.error();
    }
  }
  this.success();
}

// 仅支持单表更新
export function update(core: Core, options: UpdateType): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkUpdateOption(options);
    if (type === RequestParameterReturnType.ERR) {
      callBackOptions.error(message);
    }
    const temporaryTableManage = new TemporaryTableManage();
    temporaryTableManage.setOptions<UpdateType>(data as UpdateType);
    const cnFn = (data: Array<PromiseSettledResult<any>>) => {
      return collectionResult.call(callBackOptions, data);
    };

    const handleOpenStore = (core: Core) => {
      switch (type) {
        case RequestParameterReturnType.UNDEF:
        case RequestParameterReturnType.PARAM:
          processUpdateLogic(core, data!).then(cnFn);
          break;
        default:
          callBackOptions.success();
          break;
      }
    };
    try {
      handleOpenStore(core);
    } catch (error) {
      callBackOptions.error(error);
    }
  });
}

export function processUpdateLogic(
  core: Core,
  option: UpdateType
): Promise<any> {
  function updateData(cursor: CustomCursorValue) {
    return promise(async res => {
      const set = option.set;
      if (!hasOwn(cursor, 'cursorValue')) {
        return res!([]);
      }
      const cursorValue = cursor.cursorValue;
      for (const key in set) {
        if (hasOwn(cursorValue, key)) {
          cursorValue[key] = set[key];
        }
      }
      try {
        await updateCursor(cursor.cursor!, cursorValue).then(res);
      } catch (error) {
        return [];
      }
    });
  }

  function updateCursor(cursor: CursorCallBackValue, value: any) {
    return promise(res => {
      cursor.update(value);
      res(true);
    });
  }

  async function updateScheduler(
    cursor: CustomCursorValue,
    WhereRaw: WhereRaw[]
  ): Promise<Array<object>> {
    if (!cursor) return [];

    if (WhereRaw.length) {
      for (let index = 0; index < WhereRaw.length; index++) {
        const raw = WhereRaw[index];
        if (cursor.cursorValue !== raw.originValue) {
          return [];
        }
      }
      await updateData(cursor);
      return [];
    }
    await updateData(cursor);
    return [];
  }
  const whereInstance = new WhereManager(
    option.where!,
    core,
    option.from,
    JoinType.INNER_JOIN,
    undefined,
    updateScheduler
  );
  return whereInstance.execute();
}
