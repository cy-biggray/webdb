import { select } from './dql';
import { update, insert, del } from './dml';
import { OperationType } from '@webdb/core';
export * from './dql';
export * from './dcl';
export * from './ddl';
export * from './dml';

export enum QRYType {
  INSERT = 'insert',
  DELETE = 'delete',
  UPDATE = 'update',
  SELECT = 'select',
  INIT_DB = 'initDB'
}

export const initDB = (qry: object | undefined) => {
  console.log('initdb....', qry);
  return 11111;
};

export const qry = (qry: object) => {
  const { type } = qry as { type: string };
  switch (type) {
    case QRYType.INSERT:
      insert(qry);
      break;
    case QRYType.DELETE:
      del(qry);
      break;
    case QRYType.UPDATE:
      update(qry);
      break;
    case QRYType.SELECT:
      select(qry);
      break;
    case QRYType.INIT_DB:
  }
};
