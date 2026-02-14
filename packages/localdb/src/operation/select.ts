import {
  customObject,
  getLength,
  hasOwn,
  mergeObject,
  MultiValueQueryIndex,
  promise,
  resultCB
} from '@dswda/shared';
import {
  Join,
  JoinType,
  QueryOptions,
  ResultDQL,
  ResultType,
  SelectOption,
  Where
} from '@dswda/types';
import { checkSelectOptions } from '../help';
import TempTable from './TempTable';
import Core from '../core';
import { WhereRaw } from './where/help';
import {
  CursorRecord,
  CursorResult,
  CustomCursor,
  hasCursorValue,
  isCursorRecord,
  WhereManager
} from './where';
import { diffTypesOfJoin } from './join';
import { processFields } from './datascraps';

type QueryRecord = object;
type FlattenableQueryData = Array<QueryRecord | Array<QueryRecord>>;

// join/where 组合阶段可能返回嵌套数组，这里先统一拍平成单层结果再继续投影。
export function collectionResult(
  result: FlattenableQueryData
): Array<QueryRecord> {
  const queryData: Array<QueryRecord> = [];
  if (!getLength(result)) {
    return queryData;
  }

  // process select
  for (let i = 0; i < result.length; i++) {
    const item = result[i];
    if (Array.isArray(item)) {
      queryData.push(...item);
      continue;
    }
    queryData.push(item);
  }
  return queryData;
}

export async function select(core: Core, options: QueryOptions) {
  return resultCB<ResultDQL>(ResultType.DQL, callBackOptions => {
    const queryOptions = checkSelectOptions(options);
    if (!queryOptions) {
      return callBackOptions.error('Parameter error');
    }
    let result: CursorResult = [];
    let tableIndex: MultiValueQueryIndex<object>;
    const tempTable = new TempTable();

    tempTable.setResult(result).setOptions<SelectOption>(queryOptions);

    function detectingTableRowData(
      cursor: CustomCursor,
      whereRawList: Array<WhereRaw>,
      joinType: JoinType
    ): CursorResult {
      if (!getLength(result)) {
        return diffTypesOfJoin(
          cursor,
          [],
          tempTable,
          whereRawList,
          undefined,
          joinType
        );
      }
      if (!whereRawList.length) {
        return diffTypesOfJoin(
          cursor,
          result,
          tempTable,
          [],
          undefined,
          joinType
        );
      }
      if (!tableIndex) {
        tableIndex = new MultiValueQueryIndex<
          (typeof result)[0]
        >().arrayToIndex(
          whereRawList.map(whereRaw => whereRaw.vStore + '.' + whereRaw.v),
          result
        );
      }
      const mergeData = diffTypesOfJoin(
        cursor,
        result,
        tempTable,
        whereRawList,
        tableIndex,
        joinType
      );
      return mergeData;
    }

    // 合并表数据
    function mergeTableData(
      temporaryTableData: CursorResult,
      tableList: Array<CursorRecord>,
      core: Core,
      tableName: string
    ) {
      if (!temporaryTableData.length || !tableList.length) return [];
      const list: CursorResult = [];
      const tempTable = new TempTable();
      tempTable.add({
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
    async function joinLogic(joinList: Array<Join>, tempTable: TempTable) {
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
            tempTable
          );
        } else {
          const tableList = await processSelectAll(core, join.name);
          result = mergeTableData(result, tableList, core, join.name);
        }
        tempTable
          .add({
            name: join.name,
            fields: core.db.objectStoreNames()
          })
          .setResult(result);
      }
    }

    function processDataScraps(queryData: Array<QueryRecord>) {
      if (!queryData.length) {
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
    function checkWhere(cursor: CustomCursor): CursorResult {
      if (!hasCursorValue(cursor) || !isCursorRecord(cursor.cursorValue)) {
        return [];
      }
      return [cursor.cursorValue];
    }
    function searchTableData(tableName: string) {
      return promise<CursorResult>(async resolve => {
        tempTable.add({
          name: core.db.databaseName,
          fields: core.db.objectStoreNames()
        });
        result = await processSelect(
          core,
          tableName,
          queryOptions?.where,
          checkWhere,
          JoinType.INNER_JOIN,
          tempTable
        );
        tempTable.setResult(result);
        if (queryOptions!.join) {
          await joinLogic(queryOptions!.join, tempTable);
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

export function processSelectAll(core: Core, tableName: string) {
  return promise<Array<CursorRecord>>((res, rej) => {
    try {
      const request = core.selectAll(tableName);
      res(request);
    } catch (error) {
      rej(error);
    }
  });
}

export function processSelect(
  core: Core,
  tableName: string,
  where: Where | undefined,
  scheduler: (
    cursor: CustomCursor,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ) => Promise<CursorResult> | CursorResult,
  type: JoinType = JoinType.INNER_JOIN,
  tempTable: TempTable
): Promise<CursorResult> {
  if (!where || !where.length) {
    return processSelectAll(core, tableName);
  }
  const schedulerFn = async function (
    cursor: CustomCursor,
    whereRaw: Array<WhereRaw>,
    type: JoinType
  ): Promise<CursorResult> {
    return scheduler(cursor, whereRaw, type);
  };

  const whereInstance = new WhereManager(
    where,
    core,
    tableName,
    type,
    tempTable,
    schedulerFn
  );
  return whereInstance.execute();
}
