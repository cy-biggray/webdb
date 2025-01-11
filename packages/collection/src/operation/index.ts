import { getStore, createTra, addStoreList } from '../defination';
import {
  checkSelectOptions,
  checkDeleteOption,
  checkUpdateOption
} from '../help';
import { deleteAll, processDeleteLogic } from './delete';
import { CustomCursorValue, openStore } from '../defination/store';
import {
  SetMeta,
  UpdateType,
  queryOptions,
  SelectOption,
  JoinType,
  Join,
  InsertTypeMeta,
  InsertType,
  DeleteType,
  ResultType,
  IDBTransactionMode,
  ReturnType,
  ResultCollect,
  ResultDML,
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
  resultCB,
  promiseReject
} from '@dswda/shared';
import TempTable from './TempTable';
import { WhereRaw } from './where/help';
import { diffTypesOfJoin } from './join';
import { processFields } from './datascraps';
export interface PromiseFulfilledResult<T> {
  status: 'fulfilled';
  value: T;
}

export interface PromiseRejectedResult {
  status: 'rejected';
  reason: any;
}

export type PromiseSettledResult<T> =
  | PromiseFulfilledResult<T>
  | PromiseRejectedResult;

export function isInsertValueType(value: InsertTypeMeta) {
  if (!value || !isObject(value)) return false;
  return true;
}

export function isUpdateSetMetaType(updateSetMeta: SetMeta) {
  if (!updateSetMeta || !isObject(updateSetMeta)) return false;
  return true;
}

function collectionResult(result: Array<PromiseSettledResult<any>>) {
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

export function addTableData(options: InsertType): Promise<boolean> {
  const { into, values } = options;
  return createTra(into, IDBTransactionMode.READWRITE).then(
    (res: IDBTransaction) => {
      const objectStore: IDBObjectStore = res.objectStore(into);
      return addStoreList(objectStore, values!);
    }
  );
}

export const insert = (insertOption: InsertType) => {
  return resultCB<ResultDML>(ResultType.DML, callBackOptions => {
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

function processDeleteAll(store: IDBObjectStore, cbData: ResultCollect) {
  deleteAll(store)
    .then(res => {
      cbData?.success(res);
    })
    .catch(cbData?.error || noop);
}

export async function select(options: queryOptions) {
  return resultCB<ResultDQL>(ResultType.DQL, callBackOptions => {
    const queryOptions = checkSelectOptions(options)!;
    let result: Array<any> = [];
    let tableIndex: MultiValueQueryIndex;
    const tempTable = new TempTable();

    tempTable.setResult(result).setOptions<SelectOption>(queryOptions);

    function detectingTableRowData(
      cursor: CustomCursorValue,
      whereRawList: Array<WhereRaw>,
      JoinType: JoinType.CROSS_JOIN
    ): Array<object> {
      if (!getLength(result)) {
        return diffTypesOfJoin(
          cursor,
          [],
          tempTable,
          whereRawList,
          undefined,
          JoinType
        );
      }
      if (!whereRawList.length) {
        return diffTypesOfJoin(
          cursor,
          result,
          tempTable,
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
        tempTable,
        whereRawList,
        tableIndex,
        JoinType
      );
      return mergeData;
    }

    function mergeTableData(
      temporaryTableData: Array<object>,
      tableList: Array<object>,
      store: IDBObjectStore
    ) {
      if (!temporaryTableData.length || !tableList.length) return [];
      const list: Array<object> = [];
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

    function searchTableData(tableName: string) {
      return openStore(tableName, IDBTransactionMode.READONLY).then(
        async store => {
          // debugger;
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

    searchTableData(queryOptions.from)
      .then(collectionResult)
      .then(processDataScraps)
      .catch(callBackOptions.error);
  });
}

export function del(options?: DeleteType | string) {
  return resultCB<ResultDML>(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkDeleteOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
      return;
    }
    const tempTable = new TempTable();
    const callBack = (data: Array<PromiseSettledResult<any>>) => {
      const result = collectionResult(data);
      callBackOptions.success(result);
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

// 当前仅智齿单表更新
export function update(options: UpdateType) {
  return resultCB<ResultDML>(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkUpdateOption(options);
    if (type === ReturnType.ERROR) {
      callBackOptions.error(message);
    }
    const tempTable = new TempTable();
    tempTable.setOptions<UpdateType>(data as UpdateType);
    const callBack = (data: Array<PromiseSettledResult<any>>) => {
      const result = collectionResult(data);
      callBackOptions.success(result);
    };

    const handleOpenStore = (store: IDBObjectStore) => {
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
    openStore(data!.from, IDBTransactionMode.READWRITE)
      .then(handleOpenStore)
      .catch(callBackOptions.error || noop);
  });
}

export * from './select';
export * from './delete';
export * from './update';
export * from './where';
export * from './join';
