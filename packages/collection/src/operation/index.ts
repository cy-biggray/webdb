import { ResultType, IDBTransactionMode, VALID_RETURN_TYPE } from '../enum';
import { resultCB, resultCollectType } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import { noop, validateDelete, validateSelect, validateUpdate } from '../help';
import { deleteAll, processDeleteLogic, DeleteType } from './delete';
import { openStore } from '../defination/store';
import { WhereQry } from './where';
import { processSelectAll, processSelect } from './select';
import { processUpdateLogic } from './update';
import { getLength } from '@webdb/shared';

interface PromiseFulfilledResult<T> {
  status: 'fulfilled';
  value: T;
}

interface PromiseRejectedResult {
  status: 'rejected';
  reason: any;
}

type PromiseSettledResult<T> =
  | PromiseFulfilledResult<T>
  | PromiseRejectedResult;

export type InsertTypeMeta = {
  [key: string]: string;
};

export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};

export interface BaseQry {
  order?: 'asc' | 'desc';
  groupBy?: string | Array<string>;
  limit?: number | Array<number>;
  having?: object;
  where?: WhereQry;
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
  table?: string;
}

function collectionResult(
  this: resultCollectType,
  result: Array<PromiseSettledResult<any>>
) {
  // debugger;
  this.data.result = [];
  if (!getLength(result)) {
    this.success();
    return;
  }

  for (let i = 0; i < result.length; i++) {
    const item = result[i];
    switch (item.status) {
      case 'fulfilled':
        this.data.result.push(...item.value);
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
  return resultCB(ResultType.DML, data => {
    if (!getStore(qry.into)) {
      data?.error();
      return;
    }
    addStore(qry).then(res => {
      data!.data.result = res;
      data?.success();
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
  return resultCB(ResultType.DML, cbData => {
    openStore(name, IDBTransactionMode.READONLY).then(store => {
      processSelectAll(store)
        .then(res => cbData?.success(res))
        .catch(cbData?.error || noop);
    });
  });
};
export async function select(qry: any): Promise<any> {
  return resultCB(ResultType.DQL, cbData => {
    const { type, data } = validateSelect(qry);
    console.log('lxh---select:::', type, data);
    // todo... 这种判断可以用装饰器统一处理
    if (type === VALID_RETURN_TYPE.ERR) {
      cbData?.error('store  is undefined or  unexistence');
      return;
    }
    const cnFn = (data: Array<PromiseSettledResult<any>>) =>
      collectionResult.call(cbData!, data);

    openStore(data.from, IDBTransactionMode.READONLY).then(store => {
      switch (type) {
        case VALID_RETURN_TYPE.UNDEF:
          processSelectAll(store)
            .then(res => cbData?.success(res))
            .catch(cbData?.error || noop);
          break;
        case VALID_RETURN_TYPE.PARAM:
          processSelect(store, data).then(cnFn);
          break;
        default:
          cbData?.success();
          break;
      }
    });
  });
}

export function del(qry?: DeleteType | string): Promise<any> {
  return resultCB(ResultType.DML, cbData => {
    // debugger;
    const { type, data } = validateDelete(qry);
    if (type === VALID_RETURN_TYPE.ERR) {
      cbData?.error('store  is undefined or  unexistence');
      return;
    }
    const cnFn = (data: Array<PromiseSettledResult<any>>) =>
      collectionResult.call(cbData!, data);
    openStore(data.from, IDBTransactionMode.READWRITE)
      .then(store => {
        switch (type) {
          case VALID_RETURN_TYPE.UNDEF:
            processDeleteAll(store, cbData!);
            break;
          case VALID_RETURN_TYPE.PARAM:
            processDeleteLogic(store, data as DeleteType)
              .then(cnFn)
              .catch(cbData?.error);
            break;
          default:
            cbData?.success();
            break;
        }
      })
      .catch(cbData?.error || noop);
  });
}

export function update(qry: UpdateType): Promise<any> {
  return resultCB(ResultType.DML, cbData => {
    // debugger;
    const { type, data } = validateUpdate(qry);
    if (type === VALID_RETURN_TYPE.ERR) {
      cbData?.error('from or set is undefined');
    }
    const cnFn = (data: Array<PromiseSettledResult<any>>) =>
      collectionResult.call(cbData!, data);

    const handleOpenStore = (store: IDBObjectStore) => {
      switch (type) {
        case VALID_RETURN_TYPE.UNDEF:
          // processUpdateAll(store);
          processUpdateLogic(store, data as UpdateType).then(cnFn);
          break;
        case VALID_RETURN_TYPE.PARAM:
          processUpdateLogic(store, data as UpdateType).then(cnFn);
          break;
        default:
          cbData?.success();
          break;
      }
    };
    openStore(data.from, IDBTransactionMode.READWRITE)
      .then(handleOpenStore)
      .catch(cbData?.error || noop);
  });
}

export { DeleteType } from './delete';
export { SelectType } from './select';
