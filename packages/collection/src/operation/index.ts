import {
  ResultType,
  IDBTransactionMode,
  QUERY_PARAMS_RETURN_TYPE
} from '../enum';
import { resultCB, resultCollectType } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import {
  checkSelectOptions,
  noop,
  validateDelete,
  validateUpdate
} from '../help';
import { deleteAll, processDeleteLogic, DeleteType } from './delete';
import { CustomCursorValue, openStore } from '../defination/store';
import { WhereMeta, WhereQry } from './where';
import { processSelectAll, processSelect, queryOptions, Join } from './select';
import { processUpdateLogic } from './update';
import {
  assignJoin,
  clone,
  customObject,
  domStringListToArray,
  getLength,
  hasOwn,
  isArray,
  isObject,
  mergeObject,
  MultiValueQueryIndex,
  promiseResolve
} from '@webdb/shared';
import { JoinType } from '@webdb/core';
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
  [key: string]: string;
};

export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};

export type joinMeta = {
  name?: string;
  on?: Array<{ string: WhereMeta }>;
  type?: JoinType;
};

export interface BaseQry {
  order?: 'asc' | 'desc';
  groupBy?: string | Array<string>;
  limit?: number | Array<number>;
  having?: object;
  where?: WhereQry;
  join?: Array<joinMeta>;
}

export type SetMeta = {
  [key: string]: any;
};
export interface UpdateType extends BaseQry {
  from: string;
  set: SetMeta;
  where?: WhereQry;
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

export function addStore(qry: InsertType): Promise<boolean> {
  const { into, values } = qry;
  return createTra(into, IDBTransactionMode.READWRITE).then(res => {
    const objectStore: IDBObjectStore = res.objectStore(into);
    return addStoreList(objectStore, values!);
  });
}

export const insert = (qry: InsertType) => {
  return resultCB(ResultType.DML, callBackOptions => {
    if (!getStore(qry.into)) {
      callBackOptions.error();
      return;
    }
    addStore(qry).then(res => {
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
export const get = (name: string) => {
  return resultCB(ResultType.DML, callBackOptions => {
    openStore(name, IDBTransactionMode.READONLY).then(store => {
      processSelectAll(store)
        .then(res => callBackOptions.success(res))
        .catch(callBackOptions.error || noop);
    });
  });
};

function setQryProtoTemporaryInfo(
  this: any,
  result: Array<object>,
  tmpDataName: String
) {
  if (!hasOwn(this, 'temporaryInfo')) {
    this.temporaryInfo = {
      name: tmpDataName + this.tables[0],
      result
    };
  }
}

function createJoinReadWhere(on: Array<any>, where: Array<any>) {
  if (!getLength(where)) {
    return on;
  }
  if (!getLength(on)) {
    return where;
  }
  const realWhereList = [];
  for (let i = 0; i < on.length; i++) {
    const onMeta = on[i];
    for (let j = 0; j < where.length; j++) {
      const whereMeta = where[j];
      if (!isObject(whereMeta)) continue;
      realWhereList.push(assignJoin(onMeta, whereMeta));
    }
  }
  return realWhereList;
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
      .setOptions(queryOptions);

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
          keyof typeof result[0]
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
          if (false) {
            // result = await processSelect(store,queryOptions.where)
          } else {
            result = await processSelectAll(
              store,
              temporaryTableInfomationManagement
            );
          }
          if (queryOptions.join) {
            await joinLogic(
              queryOptions.join,
              temporaryTableInfomationManagement
            );
          }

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
    const { type, data } = validateDelete(qry);
    if (type === QUERY_PARAMS_RETURN_TYPE.ERR) {
      callBackOptions.error('store  is undefined or  unexistence');
      return;
    }
    const cnFn = (data: Array<PromiseSettledResult<any>>) =>
      collectionResult.call(callBackOptions, data);
    openStore(data.from, IDBTransactionMode.READWRITE)
      .then(store => {
        switch (type) {
          case QUERY_PARAMS_RETURN_TYPE.UNDEF:
            processDeleteAll(store, callBackOptions);
            break;
          case QUERY_PARAMS_RETURN_TYPE.PARAM:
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

export function update(qry: UpdateType): Promise<any> {
  return resultCB(ResultType.DML, callBackOptions => {
    const { type, data } = validateUpdate(qry);
    if (type === QUERY_PARAMS_RETURN_TYPE.ERR) {
      callBackOptions.error('from or set is undefined');
    }
    const cnFn = (data: Array<PromiseSettledResult<any>>) =>
      collectionResult.call(callBackOptions, data);

    const handleOpenStore = (store: IDBObjectStore) => {
      switch (type) {
        case QUERY_PARAMS_RETURN_TYPE.UNDEF:
          processUpdateLogic(store, data as UpdateType).then(cnFn);
          break;
        case QUERY_PARAMS_RETURN_TYPE.PARAM:
          processUpdateLogic(store, data as UpdateType).then(cnFn);
          break;
        default:
          callBackOptions.success();
          break;
      }
    };
    openStore(data!.from!, IDBTransactionMode.READWRITE)
      .then(handleOpenStore)
      .catch(callBackOptions.error || noop);
  });
}

export { DeleteType } from './delete';
export { SelectType } from './select';
