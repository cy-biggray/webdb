import {
  ResultType,
  IDBTransactionMode,
  QUERY_PARAMS_RETURN_TYPE
} from '../enum';
import { resultCB, resultCollectType } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import {
  isExistParm,
  noop,
  tableWhereCondition,
  validateDelete,
  validateSelect,
  validateUpdate
} from '../help';
import { deleteAll, processDeleteLogic, DeleteType } from './delete';
import { openStore } from '../defination/store';
import { WhereMeta, WhereQry } from './where';
import {
  processSelectAll,
  processSelect,
  processSelectCBMeta,
  processSelectCBMetaObject,
  processSelectCBMetaArray
} from './select';
import { processUpdateLogic } from './update';
import {
  assignJoin,
  clone,
  getLength,
  hasOwn,
  isArray,
  isObject,
  promiseResolve
} from '@webdb/shared';
import { JOIN_TYPE_ENUM } from '@webdb/core';
import { MergeTableOptions } from './mergeTableOptions';
import { queryParams } from '../types/help';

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
  type?: JOIN_TYPE_ENUM;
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
export interface OprationContext extends BaseQry {
  tables?: Array<string>; // 多表查询|单表查询的表name集合
  _tables?: Array<string>;
  mergeTableOptions: MergeTableOptions;
}

// join表连接合并中间参数
export interface joinMergeQry {
  joinMergeTableName?: string; // join合并中间表名称
  joinTableList?: Array<PromiseSettledResult<any>>; // join合并中间表数据临时表
  type?: JOIN_TYPE_ENUM;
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

function copyTables(qry: OprationContext) {
  if (hasOwn(qry, '_tables')) return;
  qry._tables = clone(qry.tables);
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
const getJoinTableWhere = (
  where: WhereQry,
  joinMeta: joinMeta,
  preStoreName: string
) => {
  if (!hasOwn(joinMeta, 'on')) {
    joinMeta = { on: [] };
  }
  if (!where) {
    where = [];
  }
  // 让on和where的条件合并
  const joinRealWhere = createJoinReadWhere(
    joinMeta.on!,
    tableWhereCondition(preStoreName, where)
  );
  return joinRealWhere;
};

export async function select(qry: any): Promise<any> {
  const mergeTableOptions = new MergeTableOptions();
  return resultCB(ResultType.DQL, callBackOptions => {
    const { type, data } = validateSelect(qry);
    copyTables(data as any as OprationContext);
    if (type === QUERY_PARAMS_RETURN_TYPE.ERR) {
      callBackOptions.error('store  is undefined or  unexistence');
      return;
    }

    function processOpenStore(
      tableName: string,
      type: QUERY_PARAMS_RETURN_TYPE,
      uniteCondition?: OprationContext & queryParams,
      joinQry?: joinMergeQry
    ): Promise<Array<PromiseSettledResult<any>>> {
      return openStore(tableName, IDBTransactionMode.READONLY).then(store => {
        // debugger;
        switch (type) {
          case QUERY_PARAMS_RETURN_TYPE.UNDEF:
            return processSelectAll(store, uniteCondition, joinQry)
              .then(res => processJoin(res, store))
              .catch(callBackOptions.error || noop);
          case QUERY_PARAMS_RETURN_TYPE.PARAM:
            return processSelect(store, uniteCondition!, joinQry).then(res =>
              processJoin(res, store)
            );
          default:
            return promiseResolve([]);
        }
      });
    }

    const processJoin = async (
      resultData: processSelectCBMeta,
      store: IDBObjectStore
    ) => {
      let preResult: processSelectCBMetaObject;
      // debugger;
      if (isArray(resultData)) {
        preResult = {
          result: resultData as processSelectCBMetaArray,
          tableName: store.name
        };
      } else {
        preResult = resultData as processSelectCBMetaObject;
      }
      const { result, tableName } = preResult;
      mergeTableOptions.add(tableName, result);

      const { tables, join = [] } = data as any;

      if (!getLength(join)) {
        // 单表连接 || 解析完成
        return promiseResolve(result);
      }
      let resultList: Array<PromiseSettledResult<any>> = [];
      while (getLength(tables) > 1) {
        const joinTableName = tables.splice(1, 1)[0];
        const joinOnMeta = join.shift();
        if (!hasOwn(joinOnMeta, 'name') || joinTableName !== joinOnMeta.name)
          continue;
        setQryProtoTemporaryInfo.call(data, result, preResult.tableName);
        // tip: 要判断下，where和join存在相同条件，应该去除而不是合并
        // lxh---todo ?? 应该把复杂的where条件合并成join
        const where = getJoinTableWhere(data.where!, joinOnMeta, joinTableName);

        const { type, data: uniteCondition } = isExistParm(where);
        // 111
        resultList = await processOpenStore(
          joinTableName,
          type,
          {
            ...data,
            where: uniteCondition,
            mergeTableOptions
          },
          {
            joinMergeTableName: tableName,
            joinTableList: result,
            type: joinOnMeta.type
          }
        );
      }
      return resultList;
    };

    processOpenStore(data.from, type!, {
      ...data,
      mergeTableOptions
    })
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
