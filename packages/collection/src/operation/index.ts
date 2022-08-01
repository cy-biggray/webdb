import { ResultType, IDBTransactionMode, DELETE_TYPE } from '../enum';
import { resultCB } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import { validDeleteParam } from '../help';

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
  return createTra(qry.into, IDBTransactionMode.READWRITE).then(res => {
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

export function del(qry?: deleteType): Promise<any> {
  return resultCB(ResultType.DML, data => {
    console.log('lxh---delete::', qry);
    const obj = validDeleteParam(qry);
    switch (obj.type) {
      case DELETE_TYPE.UNDEF:
        console.log(111);
        break;
      case DELETE_TYPE.PARAM:
        console.log(222);
        break;
      default:
      // todo... 意外情况，什么都不做
    }
  });
}
