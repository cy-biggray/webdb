import { hasOwn, promise, resultCB } from '@dswda/shared';
import { JoinType, ReturnType, ResultType, UpdateType } from '@dswda/types';
import { checkUpdateOption } from '../help';
import TemporaryTableManage from './TemporaryTableManage';
import { PromiseSettledResult } from '@dswda/collection';
import { CustomCursorValue, WhereManager } from './where';
import { WhereRaw } from './where/help';
import Core from '../core';
import { CursorCallBackValue } from '../core/DatabaseFactory';
import { collectionResult } from './select';

// 仅支持单表更新
export function update(core: Core, options: UpdateType): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkUpdateOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
    }
    const temporaryTableManage = new TemporaryTableManage();
    temporaryTableManage.setOptions<UpdateType>(data as UpdateType);
    const callBack = (data: Array<PromiseSettledResult<any>>) => {
      const result = collectionResult(data);
      callBackOptions.success(result);
    };

    const handleOpenStore = (core: Core) => {
      switch (type) {
        case ReturnType.NONE:
        case ReturnType.PARAM:
          processUpdateLogic(core, data!).then(callBack);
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
