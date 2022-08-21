import { ResultType, IDBTransactionMode, VALID_RETURN_TYPE } from '../enum';
import { resultCB, resultCollectType } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import { noop, validateDelete, validateSelect, validateUpdate } from '../help';
import { deleteAll, processDeleteLogic, DeleteType } from './delete';
import { openStore } from '../defination/store';
import { WhereQry } from './where';
import { processSelectAll, processSelect } from './select';
import { processUpdateAll, processUpdateLogic } from './update';

// todo... 需要加一个执行锁，来统一处理；考虑是放到core还是plugin下各自处理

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

export async function select(qry: any): Promise<any> {
  return resultCB(ResultType.DQL, cbData => {
    const { type, data } = validateSelect(qry);
    // todo... 这种判断可以用装饰器统一处理
    if (type === VALID_RETURN_TYPE.ERR) {
      cbData?.error('store  is undefined or  unexistence');
      return;
    }
    openStore(data.from, IDBTransactionMode.READONLY).then(store => {
      switch (type) {
        case VALID_RETURN_TYPE.UNDEF:
          processSelectAll(store)
            .then(res => {
              cbData?.success(res);
            })
            .catch(cbData?.error || noop);
          break;
        case VALID_RETURN_TYPE.PARAM:
          processSelect(store, data).then(cbData?.success);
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
    openStore(data.from, IDBTransactionMode.READWRITE)
      .then(store => {
        switch (type) {
          case VALID_RETURN_TYPE.UNDEF:
            processDeleteAll(store, cbData!);
            break;
          case VALID_RETURN_TYPE.PARAM:
            processDeleteLogic(store, data as DeleteType)
              .then(cbData?.success)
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
  console.log('lxh---update:::', qry);
  return resultCB(ResultType.DML, cbData => {
    // debugger;
    const { type, data } = validateUpdate(qry);
    if (type === VALID_RETURN_TYPE.ERR) {
      cbData?.error('from or set is undefined');
    }
    const handleOpenStore = (store: IDBObjectStore) => {
      switch (type) {
        case VALID_RETURN_TYPE.UNDEF:
          // processUpdateAll(store);
          processUpdateLogic(store, data as UpdateType);
          break;
        case VALID_RETURN_TYPE.PARAM:
          processUpdateLogic(store, data as UpdateType);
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
