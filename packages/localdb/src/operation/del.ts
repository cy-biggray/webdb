import { getLength, hasOwn, promise, resultCB } from '@dswda/shared';
import {
  DeleteType,
  JoinType,
  RequestParameterReturnType,
  resultCollectType,
  ResultType
} from '@dswda/types';
import { checkDeleteOption } from '../help';
import TemporaryTableManage from './TemporaryTableManage';
import { PromiseSettledResult } from '@dswda/collection';
import Core from '../core';
import { CustomCursorValue, WhereManager } from './where';
import { WhereRaw } from './where/help';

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

export function del(core: Core, options?: DeleteType | string): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkDeleteOption(options);
    if (type === RequestParameterReturnType.ERR) {
      callBackOptions.error(message);
      return;
    }
    const temporaryTableManage = new TemporaryTableManage();
    const cnFn = (data: Array<PromiseSettledResult<any>>) => {
      return collectionResult.call(callBackOptions, data);
    };

    const { from } = data as DeleteType;

    temporaryTableManage.add({
      name: from,
      fields: core.db.objectStoreNames()
    });

    switch (type) {
      case RequestParameterReturnType.UNDEF:
        processDeleteAll(core, from).then(cnFn).catch(callBackOptions.error);
        break;
      case RequestParameterReturnType.PARAM:
        processDeleteLogic(core, data as DeleteType)
          .then(cnFn)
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
    // if (!(innerCursor instanceof IDBCursorWithValue)) {
    //   return [];
    // }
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
