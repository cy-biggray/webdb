import { hasOwn, promise, promiseResolve, resultCB } from '@dswda/shared';
import {
  DeleteType,
  JoinType,
  ReturnType,
  ResultType,
  ResultDelete,
  DeleteResult
} from '@dswda/types';
import { checkDeleteOption } from '../help';
import TempTable from './TempTable';
import Core from '../core';
import { CursorResult, CustomCursor, WhereManager } from './where';
import { WhereRaw } from './where/help';

export function del(core: Core, options?: DeleteType | string) {
  return resultCB<ResultDelete>(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkDeleteOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
      return;
    }
    const tempTable = new TempTable();
    const callBack = (data: DeleteResult | undefined) => {
      // const result = collectionResult(data);
      callBackOptions.success(data);
    };

    const { from } = data as DeleteType;

    tempTable.add({
      name: from,
      fields: core.db.objectStoreNames()
    });

    switch (type) {
      case ReturnType.NONE:
        processDeleteAll(core, from)
          .then(callBack)
          .catch(callBackOptions.error);
        break;
      case ReturnType.PARAM:
        processDeleteLogic(core, data as DeleteType)
          .then(callBack)
          .catch(callBackOptions.error);
        break;
      default:
        callBackOptions.success();
        break;
    }
  });
}

function processDeleteAll(core: Core, tableName: string) {
  return promise<boolean>(res => {
    const result = core.deleteAll(tableName);
    res(result);
  });
}

export function processDeleteLogic(core: Core, option?: DeleteType) {
  const deleteScheduler = async function (
    cursor: CustomCursor,
    WhereRaw: WhereRaw[]
  ): Promise<CursorResult> {
    const innerCursor = cursor.cursor!;

    if (!WhereRaw.length) {
      hasOwn(cursor, 'cursorValue') && innerCursor.delete();
      return [];
    }
    WhereRaw.forEach(raw => {
      if (
        hasOwn(raw, 'cursorValue') &&
        cursor.cursorValue === raw.originValue
      ) {
        innerCursor.delete();
      }
    });
    return [];
  };
  if (option?.where) {
    const whereInstance = new WhereManager(
      option?.where,
      core,
      option.from,
      JoinType.INNER_JOIN,
      undefined,
      deleteScheduler
    );
    whereInstance.execute();
    return promiseResolve(true);
  } else {
    return processDeleteAll(core, option!.from);
  }
}
