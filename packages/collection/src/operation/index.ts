import { ResultType, IDBTransactionMode } from '../enum';
import { resultCB } from '../result';
import { getStore, createTra, addStoreList } from '../defination';

export type InsertTypeMeta = {
  [key: string]: string;
};
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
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

    console.log('lxh---data', data, qry);
  });
};
