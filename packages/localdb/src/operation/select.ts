import {
  customObject,
  getLength,
  hasOwn,
  mergeObject,
  MultiValueQueryIndex,
  promise,
  promiseReject,
  resultCB
} from '@dswda/shared';
import {
  Join,
  JoinType,
  queryOptions,
  ResultType,
  SelectOption,
  Where
} from '@dswda/types';
import { checkSelectOptions } from '../help';
import TemporaryTableManage from './TemporaryTableManage';
import Core from '../core';
import { CursorCallBackValue } from '../core/DatabaseFactory';
import { PromiseSettledResult } from '@dswda/collection';
import { WhereRaw } from './where/help';
import { CustomCursorValue, WhereManager } from './where';
import { diffTypesOfJoin } from './join';
import { processFields } from './datascraps';

export function collectionResult(result: Array<PromiseSettledResult<any>>) {
  let queryData: Array<any> = [];
  if (!getLength(result)) {
    return queryData;
  }
  const firstData = result[0];
  if (!hasOwn(firstData, 'status') && !hasOwn(firstData, 'value')) {
    // process select all
    queryData = result;
    return queryData;
  }

  // process select
  for (let i = 0; i < result.length; i++) {
    const item = result[i];
    switch (item.status) {
      case 'fulfilled':
        queryData.push(...(item.value || []));
        break;
      case 'rejected':
        queryData = [];
        promiseReject(item.reason);
        return;
      default:
        promiseReject('Execution failure');
    }
  }
  return queryData;
}

export async function select(core: Core, options: queryOptions): Promise<any> {
  return resultCB(ResultType.DQL, callBackOptions => {
    const queryOptions = checkSelectOptions(options);
    if (!queryOptions) {
      return callBackOptions.error('Parameter error');
    }
    let result: Array<any> = [];
    let tableIndex: MultiValueQueryIndex;
    const temporaryTableManage = new TemporaryTableManage();

    temporaryTableManage
      .setResult(result)
      .setOptions<SelectOption>(queryOptions);

    function detectingTableRowData(
      cursor: CustomCursorValue,
      whereRawList: Array<WhereRaw>,
      JoinType: JoinType.CROSS_JOIN
    ): Array<object> {
      if (!getLength(result)) {
        return diffTypesOfJoin(
          cursor,
          [],
          temporaryTableManage,
          whereRawList,
          undefined,
          JoinType
        );
      }
      if (!whereRawList.length) {
        return diffTypesOfJoin(
          cursor,
          result,
          temporaryTableManage,
          [],
          undefined,
          JoinType
        );
      }
      if (!tableIndex) {
        tableIndex = new MultiValueQueryIndex().arrayToIndex<
          (typeof result)[0]
        >(
          whereRawList.map(whereRaw => whereRaw.vStore + '.' + whereRaw.v),
          result
        );
      }
      const mergeData = diffTypesOfJoin(
        cursor,
        result,
        temporaryTableManage,
        whereRawList,
        tableIndex,
        JoinType
      );
      return mergeData;
    }

    function mergeTableData(
      temporaryTableData: Array<object>,
      tableList: Array<CursorCallBackValue>,
      core: Core,
      tableName: string
    ) {
      if (!temporaryTableData.length || !tableList.length) return [];
      const list: Array<object> = [];
      const temporaryTableManage = new TemporaryTableManage();
      temporaryTableManage.add({
        name: tableName,
        fields: core.db.objectStoreNames()
      });
      temporaryTableData.forEach(leftItem => {
        tableList.forEach(rightItem => {
          list.push(
            mergeObject(
              leftItem,
              customObject(rightItem, function (field: string) {
                if (hasOwn(leftItem, field)) {
                  return tableName + '.' + field;
                }
                return field;
              })
            )
          );
        });
      });
      return list;
    }
    async function joinLogic(
      joinList: Array<Join>,
      temporaryTableManage: TemporaryTableManage
    ) {
      if (!joinList.length) return result;
      for (let index = 0; index < joinList.length; index++) {
        const join = joinList[index];
        if (join.on && join.on.length) {
          result = await processSelect(
            core,
            join.name,
            join.on,
            detectingTableRowData,
            join.type,
            temporaryTableManage
          );
        } else {
          const tableList = await processSelectAll(core, join.name);
          result = mergeTableData(result, tableList, core, join.name);
        }
        temporaryTableManage
          .add({
            name: join.name,
            fields: core.db.objectStoreNames()
          })
          .setResult(result);
      }
    }

    function processDataScraps(queryData: Array<any> | undefined) {
      if (!queryData || !queryData.length) {
        callBackOptions.success(queryData);
        return true;
      }
      const { fields } = options || {};
      if (fields?.length) {
        queryData = processFields(queryData, fields);
      }
      callBackOptions.success(queryData);
      return true;
    }
    function checkWhere(cursor: CustomCursorValue) {
      return [cursor.cursorValue];
    }

    function searchTableData(tableName: string): Promise<any> {
      return promise(async (resolve, reject) => {
        temporaryTableManage.add({
          name: core.db.databaseName,
          fields: core.db.objectStoreNames()
        });
        result = await processSelect(
          core,
          tableName,
          queryOptions?.where,
          checkWhere,
          JoinType.INNER_JOIN,
          temporaryTableManage
        );
        temporaryTableManage.setResult(result);
        if (queryOptions!.join) {
          await joinLogic(queryOptions!.join, temporaryTableManage);
        }

        return resolve(result);
      });
    }

    searchTableData(queryOptions.from)
      .then(collectionResult)
      .then(processDataScraps)
      .catch(callBackOptions.error);
  });
}

export function processSelectAll(
  core: Core,
  tableName: string
): Promise<Array<CursorCallBackValue>> {
  return promise((res, rej) => {
    try {
      const request = core.selectAll(tableName);
      res(request);
    } catch (error) {
      rej!(error);
    }
  });
}

export function processSelect(
  core: Core,
  tableName: string,
  where: Where | undefined,
  scheduler: (...args: Array<any>) => any,
  type: JoinType = JoinType.INNER_JOIN,
  temporaryTableManage: TemporaryTableManage
): Promise<any> {
  if (!where || !where.length) {
    return processSelectAll(core, tableName);
  }
  where as Where;
  const schedulerFn = async function (
    cursor: CustomCursorValue,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ): Promise<Array<object>> {
    return scheduler(cursor, whereRaw, type);
  };

  const cbFn = function (res: Array<any>) {
    return res;
  };

  const whereInstance = new WhereManager(
    where,
    core,
    tableName,
    type,
    temporaryTableManage,
    schedulerFn
  );
  return whereInstance.execute().then(cbFn);
}
