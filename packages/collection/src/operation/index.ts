import { ResultType, IDBTransactionMode, DELETE_TYPE } from '../enum';
import { resultCB } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import { validDeleteParam } from '../help';
import { deleteAll } from './delete';
import { openStore } from '../defination/store';
import { initWhere } from './where';

export type InsertTypeMeta = {
  [key: string]: string;
};
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};

export type deleteType = {
  into?: string;
  where?: object;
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

export function executeWhereLogin(qry?: deleteType) {
  // initWhere(qry);
  console.log(qry);
}
export function del(qry?: deleteType | string): Promise<any> {
  return resultCB(ResultType.DML, cbData => {
    console.log('lxh---delete::', qry, cbData);
    const obj = validDeleteParam(qry);
    const { type, data } = obj;
    if (type === DELETE_TYPE.ERR) {
      cbData?.error('store name is undefined');
      return;
    }
    openStore(data.info, IDBTransactionMode.READWRITE)
      .then(store => {
        switch (type) {
          case DELETE_TYPE.UNDEF:
            deleteAll(store)
              .then(res => {
                cbData?.success(res);
              })
              .catch(err => {
                cbData?.error(err);
              });
            break;
          case DELETE_TYPE.PARAM:
            executeWhereLogin(qry as deleteType);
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
