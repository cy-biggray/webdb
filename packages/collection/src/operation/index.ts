import {
  ResultType,
  IDBTransactionMode,
  RequestParameterReturnType
} from '../enum';
import { resultCB, resultCollectType } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import {
  checkSelectOptions,
  noop,
  checkDeleteOption,
  checkUpdateOption
} from '../help';
import { deleteAll, processDeleteLogic, DeleteType } from './delete';
import { CustomCursorValue, openStore } from '../defination/store';
import { WhereMeta } from './where';
import {
  processSelectAll,
  processSelect,
  queryOptions,
  Join,
  Where,
  SelectOption
} from './select';
import { processUpdateLogic } from './update';
import {
  customObject,
  domStringListToArray,
  getLength,
  hasOwn,
  mergeObject,
  MultiValueQueryIndex,
  promiseResolve,
  isObject
} from '@dswda/shared';
import { JoinType } from '@dswda/core';
import { MergeTableOptions } from './mergeTableOptions';
import TemporaryTableInfomationManagement from './TemporaryTableInfomationManagement';
import { WhereRaw } from './where/help';
import { handingDifferentTypesOfJoin } from './join';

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

export type InsertTypeMeta = {
  [key: string]: any;
};

export function isInsertValueType(value: InsertTypeMeta) {
  if (!value || !isObject(value)) return false;
  return true;
}

export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};

export type joinMeta = {
  name?: string;
  on?: Array<Record<string, WhereMeta>>;
  type?: JoinType;
};

export type SetMeta = {
  [key: string]: any;
};

export function isUpdateSetMetaType(updateSetMeta: SetMeta) {
  if (!updateSetMeta || !isObject(updateSetMeta)) return false;
  return true;
}

export interface UpdateType {
  from: string;
  set: SetMeta;
  where?: Where;
}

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

export function addTableData(qry: InsertType): Promise<boolean> {
  const { into, values } = qry;
  return createTra(into, IDBTransactionMode.READWRITE).then(res => {
    const objectStore: IDBObjectStore = res.objectStore(into);
    return addStoreList(objectStore, values!);
  });
}

export const insert = (insertOption: InsertType) => {
  return resultCB(ResultType.DML, callBackOptions => {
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

function processDeleteAll(store: IDBObjectStore, cbData: resultCollectType) {
  deleteAll(store)
    .then(res => {
      cbData?.success(res);
    })
    .catch(cbData?.error || noop);
}

export async function select(qry: queryOptions): Promise<any> {
  // const mergeTableOptions = new MergeTableOptions();
  return resultCB(ResultType.DQL, callBackOptions => {
    const queryOptions = checkSelectOptions(qry)!;
    let result: Array<any> = [];
    let tableIndex: MultiValueQueryIndex;
    const temporaryTableInfomationManagement =
      new TemporaryTableInfomationManagement();

    temporaryTableInfomationManagement
      .setResult(result)
      .setOptions<SelectOption>(queryOptions);

    function detectingTableRowData(
      cursor: CustomCursorValue,
      whereRawList: Array<WhereRaw>,
      JoinType: JoinType.CROSS_JOIN
    ): Array<object> {
      if (!getLength(result)) {
        return handingDifferentTypesOfJoin(
          cursor,
          [],
          temporaryTableInfomationManagement,
          whereRawList,
          undefined,
          JoinType
        );
      }
      if (!whereRawList.length) {
        return handingDifferentTypesOfJoin(
          cursor,
          result,
          temporaryTableInfomationManagement,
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
      const mergeData = handingDifferentTypesOfJoin(
        cursor,
        result,
        temporaryTableInfomationManagement,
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
      const temporaryTableInfomationManagement =
        new TemporaryTableInfomationManagement();
      temporaryTableInfomationManagement.add({
        name: store.name,
        fields: domStringListToArray(store.indexNames)
      });
      temporaryTableData.forEach(leftItem => {
        tableList.forEach(rightItem => {
          list.push(
            mergeObject(
              leftItem,
              customObject(rightItem, function (field: string) {
                if (Object.prototype.hasOwnProperty.call(leftItem, field)) {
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
    async function joinLogic(
      joinList: Array<Join>,
      temporaryTableInfomationManagement: TemporaryTableInfomationManagement
    ) {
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
            temporaryTableInfomationManagement
          );
        } else {
          const tableList = await processSelectAll(
            store,
            temporaryTableInfomationManagement
          );
          result = mergeTableData(result, tableList, store);
        }
        temporaryTableInfomationManagement
          .add({
            name: store.name,
            fields: domStringListToArray(store.indexNames)
          })
          .setResult(result);
      }
    }

    function searchTableData(tableName: string): Promise<any> {
      return openStore(tableName, IDBTransactionMode.READONLY).then(
        async store => {
          // debugger;
          temporaryTableInfomationManagement.add({
            name: store.name,
            fields: domStringListToArray(store.indexNames)
          });
          result = await processSelectAll(
            store,
            temporaryTableInfomationManagement
          );
          temporaryTableInfomationManagement.setResult(result);
          if (queryOptions.join) {
            await joinLogic(
              queryOptions.join,
              temporaryTableInfomationManagement
            );
          }
          // await optimizationResult();

          return promiseResolve(result);
        }
      );
    }

    searchTableData(queryOptions.from)
      .then(collectionResult.bind(callBackOptions))
      .catch(callBackOptions.error || noop);
  });
}

export function del(qry?: DeleteType | string): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkDeleteOption(qry);
    if (type === RequestParameterReturnType.ERR) {
      callBackOptions.error(message);
      return;
    }
    const temporaryTableInfomationManagement =
      new TemporaryTableInfomationManagement();
    const cnFn = (data: Array<PromiseSettledResult<any>>) => {
      return collectionResult.call(callBackOptions, data);
    };

    openStore((data as DeleteType).from, IDBTransactionMode.READWRITE)
      .then(store => {
        temporaryTableInfomationManagement.add({
          name: store.name,
          fields: domStringListToArray(store.indexNames)
        });
        switch (type) {
          case RequestParameterReturnType.UNDEF:
            processDeleteAll(store, callBackOptions);
            break;
          case RequestParameterReturnType.PARAM:
            processDeleteLogic(store, data as DeleteType)
              .then(cnFn)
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
export function update(qry: UpdateType): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data, message } = checkUpdateOption(qry);
    if (type === RequestParameterReturnType.ERR) {
      callBackOptions.error(message);
    }
    const temporaryTableInfomationManagement =
      new TemporaryTableInfomationManagement();
    temporaryTableInfomationManagement.setOptions<UpdateType>(
      data as UpdateType
    );
    const cnFn = (data: Array<PromiseSettledResult<any>>) => {
      return collectionResult.call(callBackOptions, data);
    };

    const handleOpenStore = (store: IDBObjectStore) => {
      switch (type) {
        case RequestParameterReturnType.UNDEF:
        case RequestParameterReturnType.PARAM:
          processUpdateLogic(store, data!).then(cnFn);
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
