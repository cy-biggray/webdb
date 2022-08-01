import { ResultType, IDBTransactionMode } from '../enum';
import { resultCB } from '../result';
import { getStore, createTra, addStoreList } from '../defination';
import { qry } from '..';

export type InsertTypeMeta = {
  [key: string]: string;
};
export type InsertType = {
  into: string;
  values?: Array<InsertTypeMeta>;
};

export type deleteType = {
  from?: string;
  where?: object;
};

// delete from tb1 where a=1 and b=2
// delete({
//   from:'tb1',
//   where:{
//     a:1

//   }
// })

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

    // switch (qry) {
    // }
  });
}
