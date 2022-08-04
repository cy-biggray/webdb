import { ResultType, IDBTransactionMode, DELETE_TYPE } from '../enum';
import { resultCB, resultCollectType } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import { validDeleteParam } from '../help';
import { deleteAll, executeDeleteParamLogin, DeleteType } from './delete';
import { openStore } from '../defination/store';
import { WhereQry } from './where';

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

export interface SelectType extends BaseQry {
  from?: string;
}
export interface UpdateType extends BaseQry {
  from?: string;
  where?: WhereQry;
}

export type ContextType = DeleteType | SelectType | UpdateType;

export interface CTXType extends BaseQry {
  table: string | undefined;
}
export const _ctxQry: CTXType = {
  table: undefined,
  order: 'asc',
  groupBy: undefined,
  limit: undefined,
  having: undefined,
  where: undefined
};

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
    .catch(err => {
      cbData?.error(err);
    });
}
export function del(qry?: DeleteType | string): Promise<any> {
  return resultCB(ResultType.DML, cbData => {
    console.log('lxh---delete::', qry, cbData);
    const { type, data } = validDeleteParam(qry);
    console.log('lxh---111', type, data);
    if (type === DELETE_TYPE.ERR) {
      cbData?.error('store  is undefined or  unexistence');
      return;
    }
    openStore(data.from, IDBTransactionMode.READWRITE)
      .then(store => {
        console.log('lxh---store::::', store);
        switch (type) {
          case DELETE_TYPE.UNDEF:
            processDeleteAll(store, cbData!);
            break;
          case DELETE_TYPE.PARAM:
            executeDeleteParamLogin(data as DeleteType);
            break;
          default:
            cbData?.success();
            break;
        }
      })
      .catch(err => {
        cbData?.error(err);
      });
  });
}

export { DeleteType } from './delete';
