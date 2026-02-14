import { getStore, createTra, addStoreList } from '../definition';
import {
  checkSelectOptions,
  checkDeleteOption,
  checkUpdateOption
} from '../help';
import { deleteAll, processDeleteLogic } from './delete';
import {
  CustomCursor,
  CursorRecord,
  CursorResult,
  hasCursorValue,
  isCursorRecord,
  openStore
} from '../definition/store';
import {
  SetMeta,
  UpdateType,
  QueryOptions,
  SelectOption,
  JoinType,
  Join,
  InsertTypeMeta,
  InsertType,
  DeleteType,
  ResultType,
  IDBTransactionMode,
  ReturnType,
  ResultInsert,
  ResultDelete,
  ResultUpdate,
  DeleteResult,
  UpdateResult,
  ResultDQL
} from '@dswda/types';
import { processSelectAll, processSelect } from './select';
import { processUpdateLogic } from './update';
import {
  customObject,
  domStringListToArray,
  getLength,
  hasOwn,
  mergeObject,
  MultiValueQueryIndex,
  promiseResolve,
  noop,
  isObject,
  resultCB
} from '@dswda/shared';
import TempTable from './TempTable';
import { WhereRaw } from './where/help';
import { diffTypesOfJoin } from './join';
import { processFields } from './datascraps';

type QueryRecord = CursorRecord;
type FlattenableQueryData = Array<QueryRecord | CursorResult>;

export function isInsertValueType(value: InsertTypeMeta) {
  if (!value || !isObject(value)) return false;
  return true;
}

export function isUpdateSetMetaType(updateSetMeta: SetMeta) {
  if (!updateSetMeta || !isObject(updateSetMeta)) return false;
  return true;
}

// join/where 组合阶段可能返回嵌套数组，这里先统一拍平成单层结果再继续投影�?
function collectionResult(result: FlattenableQueryData): CursorResult {
  const queryData: CursorResult = [];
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

export function addTableData(options: InsertType): Promise<boolean> {
  const { into, values } = options;
  return createTra(into, IDBTransactionMode.READWRITE).then(
    (res: IDBTransaction) => {
      const objectStore: IDBObjectStore = res.objectStore(into);
      return addStoreList(objectStore, values!).then(() => true);
    }
  );
}

export const insert = (insertOption: InsertType) => {
  return resultCB<ResultInsert>(ResultType.DML, callBackOptions => {
    if (!getStore(insertOption.into)) {
      callBackOptions.error();
      return;
    }
    addTableData(insertOption).then(res => {
      callBackOptions.data.result = res;
      callBackOptions.success();
    });
  });
};

function processDeleteAll(store: IDBObjectStore, cbData: ResultDelete) {
  deleteAll(store)
    .then(res => {
      cbData?.success(res);
    })
    .catch(cbData?.error || noop);
}

export async function select(options: QueryOptions) {
  return resultCB<ResultDQL>(ResultType.DQL, callBackOptions => {
    const queryOptions = checkSelectOptions(options);
    if (!queryOptions) {
      callBackOptions.error('Parameter error');
      return;
    }
    let result: CursorResult = [];
    let tableIndex: MultiValueQueryIndex<CursorRecord>;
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
        ) as CursorResult;
      }
      if (!whereRawList.length) {
        return diffTypesOfJoin(
          cursor,
          result,
          tempTable,
          [],
          undefined,
          joinType
        ) as CursorResult;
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
      ) as CursorResult;
      return mergeData;
    }

    function mergeTableData(
      temporaryTableData: CursorResult,
      tableList: Array<CursorRecord>,
      store: IDBObjectStore
    ): CursorResult {
      if (!temporaryTableData.length || !tableList.length) return [];
      const list: CursorResult = [];
      const tempTable = new TempTable();
      tempTable.add({
        name: store.name,
        fields: domStringListToArray(store.indexNames)
      });
      temporaryTableData.forEach(leftItem => {
        tableList.forEach(rightItem => {
          list.push(
            mergeObject(
              leftItem,
              customObject(rightItem, function (field: string) {
                if (hasOwn(leftItem, field)) {
                  return store.name + '.' + field;
                }
                return field;
              })
            ) as CursorRecord
          );
        });
      });
      return list;
    }
    async function joinLogic(joinList: Array<Join>, tempTable: TempTable) {
      if (!joinList.length) return result;
      for (let index = 0; index < joinList.length; index++) {
        const join = joinList[index];
        const store = await openStore(join.name, IDBTransactionMode.READONLY);
        if (join.on && join.on.length) {
          result = await processSelect(
            store,
            join.on,
            detectingTableRowData,
            join.type,
            tempTable
          );
        } else {
          const tableList = await processSelectAll(store);
          result = mergeTableData(result, tableList, store);
        }
        tempTable
          .add({
            name: store.name,
            fields: domStringListToArray(store.indexNames)
          })
          .setResult(result);
      }
    }

    function searchTableData(queryOptions: QueryOptions) {
      const { from: tableName } = queryOptions;
      return openStore(tableName, IDBTransactionMode.READONLY).then(
        async store => {
          tempTable.add({
            name: store.name,
            fields: domStringListToArray(store.indexNames)
          });
          result = await processSelect(
            store,
            queryOptions.where,
            checkWhere,
            JoinType.INNER_JOIN,
            tempTable
          );

          tempTable.setResult(result);
          if (queryOptions.join) {
            await joinLogic(queryOptions.join, tempTable);
          }

          return promiseResolve(result);
        }
      );
    }

    function processDataScraps(queryData: CursorResult | undefined) {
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
    function checkWhere(cursor: CustomCursor): CursorResult {
      // #endregion
      if (!hasCursorValue(cursor) || !isCursorRecord(cursor.cursorValue)) {
        return [];
      }
      return [cursor.cursorValue];
    }

    searchTableData(queryOptions)
      // .then(collectionResult)
      .then(processDataScraps)
      .catch(callBackOptions.error);
  });
}

export function del(options?: DeleteType | string) {
  return resultCB<ResultDelete>(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkDeleteOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
      return;
    }
    const tempTable = new TempTable();
    const callBack = (data?: DeleteResult) => {
      callBackOptions.success(data);
    };

    openStore((data as DeleteType).from, IDBTransactionMode.READWRITE)
      .then(store => {
        tempTable.add({
          name: store.name,
          fields: domStringListToArray(store.indexNames)
        });
        switch (type) {
          case ReturnType.NONE:
            processDeleteAll(store, callBackOptions);
            break;
          case ReturnType.PARAM:
            processDeleteLogic(store, data as DeleteType)
              .then(callBack)
              .catch(callBackOptions.error);
            break;
          default:
            callBackOptions.success();
            break;
        }
      })
      .catch(callBackOptions.error || noop);
  });
}

// 当前仅支持单表更�?
export function update(options: UpdateType) {
  return resultCB<ResultUpdate>(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkUpdateOption(options);
    // #endregion
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
      return;
    }
    const tempTable = new TempTable();
    tempTable.setOptions<UpdateType>(data as UpdateType);
    const callBack = (data: UpdateResult) => {
      const result = collectionResult(
        data as FlattenableQueryData
      ) as UpdateResult;
      callBackOptions.success(result);
    };

    const handleOpenStore = (store: IDBObjectStore) => {
      // #endregion
      switch (type) {
        case ReturnType.NONE:
        case ReturnType.PARAM:
          processUpdateLogic(store, data!).then(callBack);
          break;
        default:
          callBackOptions.success();
          break;
      }
    };
    // #endregion
    const openStorePromise = openStore(
      data!.from,
      IDBTransactionMode.READWRITE
    );
    // #endregion
    openStorePromise.then(handleOpenStore).catch(callBackOptions.error || noop);
  });
}

export * from './select';
export * from './delete';
export * from './update';
export * from './where';
export * from './join';
