import { hasOwn, promise, resultCB } from '@dswda/shared';
import { DeleteType, JoinType, ReturnType, ResultType } from '@dswda/types';
import { checkDeleteOption } from '../help';
import TemporaryTableManage from './TemporaryTableManage';
import { PromiseSettledResult } from '@dswda/collection';
import Core from '../core';
import { CustomCursorValue, WhereManager } from './where';
import { WhereRaw } from './where/help';

import { collectionResult } from './select';

export function del(core: Core, options?: DeleteType | string): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkDeleteOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
      return;
    }
    const temporaryTableManage = new TemporaryTableManage();
    const callBacl = (data: Array<PromiseSettledResult<any>>) => {
      const result = collectionResult(data);
      callBackOptions.success(result);
    };

    const { from } = data as DeleteType;

    temporaryTableManage.add({
      name: from,
      fields: core.db.objectStoreNames()
    });

    switch (type) {
      case ReturnType.NONE:
        processDeleteAll(core, from)
          .then(callBacl)
          .catch(callBackOptions.error);
        break;
      case ReturnType.PARAM:
        processDeleteLogic(core, data as DeleteType)
          .then(callBacl)
          .catch(callBackOptions.error);
        break;
      default:
        callBackOptions.success();
        break;
    }
  });
}

function processDeleteAll(core: Core, tableName: string) {
  return promise(res => {
    const result = core.deleteAll(tableName);
    res(result);
  });
}

export function processDeleteLogic(core: Core, option?: DeleteType) {
  const deleteScheduler = async function (
    cursor: CustomCursorValue,
    WhereRaw: WhereRaw[]
  ): Promise<Array<object>> {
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
    return whereInstance.execute();
  } else {
    return processDeleteAll(core, option!.from);
  }
}
