import { hasOwn, promise, resultCB } from '@dswda/shared';
import {
  JoinType,
  ReturnType,
  ResultType,
  UpdateType,
  ResultUpdate,
  UpdateResult
} from '@dswda/types';
import { checkUpdateOption } from '../help';
import TempTable from './TempTable';
import {
  CursorResult,
  CustomCursor,
  hasCursorValue,
  isCursorRecord,
  WhereManager
} from './where';
import { WhereRaw } from './where/help';
import Core from '../core';
import { CursorCallBackValue } from '../core/DatabaseFactory';
import { collectionResult } from './select';

// 仅支持单表更新
export function update(core: Core, options: UpdateType) {
  return resultCB<ResultUpdate>(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkUpdateOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
    }
    const tempTable = new TempTable();
    tempTable.setOptions<UpdateType>(data as UpdateType);
    const callBack = (data: UpdateResult) => {
      const result = collectionResult(
        data as Array<object | Array<object>>
      ) as UpdateResult;
      callBackOptions.success(result);
    };

    const handleOpenStore = (core: Core) => {
      switch (type) {
        case ReturnType.NONE:
        case ReturnType.PARAM:
          processUpdateLogic(core, data!).then(callBack);
          break;
        default:
          callBackOptions.success([]);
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

export function processUpdateLogic(core: Core, option: UpdateType) {
  function updateData(cursor: CustomCursor) {
    return promise(async res => {
      const set = option.set;
      if (!hasCursorValue(cursor) || !isCursorRecord(cursor.cursorValue)) {
        return res([]);
      }
      const cursorValue = cursor.cursorValue as Record<string, unknown>;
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

  function updateCursor(
    cursor: CursorCallBackValue,
    value: Record<string, unknown>
  ) {
    return promise(res => {
      cursor.update(value);
      res(true);
    });
  }

  async function updateScheduler(
    cursor: CustomCursor,
    WhereRaw: WhereRaw[]
  ): Promise<CursorResult> {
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
