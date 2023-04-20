import { JOIN_TYPE_ENUM } from '@webdb/core';
import { clone, getLength, promise } from '@webdb/shared';
import {
  BaseQry,
  joinMergeQry,
  joinMeta,
  OprationContext,
  PromiseSettledResult
} from '.';
import {
  getNakedKV,
  getPromoseSettledResult,
  isExistJoinQry,
  splitWhere,
  tableWhereCondition,
  validDataType
} from '../help';
import { WhereManager } from './where';
import { processJoinLogic } from './join';
import { MergeTableOptions } from './mergeTableOptions';
import { validType } from 'packages/core/src/common/valid';

export interface SelectType extends BaseQry {
  from?: string;
}

export type diffParmMeta = {
  field: string;
  tmpField: string;
};

export type processSelectCBMetaArray = Array<PromiseSettledResult<any>>;

function transformTrueWhere(
  joinWhere: Array<joinMeta>,
  mergeTableOptions: MergeTableOptions,
  currentTableName: string,
  baseTableName: string
) {
  const whereArr = [];
  for (let index = 0; index < joinWhere.length; index++) {
    const where = joinWhere[index];
    const whereMeta: object = {};
    for (const key in where) {
      const { attr, value } = where[key];
      const { key: trueKeyTableName, value: trueKey } = getNakedKV(key);
      const { key: trueValueTableName, value: trueValue } = getNakedKV(value);

      if (trueKeyTableName === currentTableName) {
        let trueField = mergeTableOptions.getTrueField(
          trueValueTableName,
          trueValue
        );
        whereMeta[trueKey] = {
          attr,
          value: trueField || baseTableName
        };
      } else if (trueValueTableName === currentTableName) {
        const trueField = mergeTableOptions.getTrueField(
          trueKeyTableName,
          trueKey
        );
        whereMeta[trueValue || baseTableName] = { attr, value: trueField };
      } else {
        continue;
      }
    }
    if (getLength(whereMeta)) {
      whereArr.push(whereMeta);
    }
  }
  return whereArr;
}

export type processSelectCBMetaObject = {
  tableName: string;
  result: Array<PromiseSettledResult<any>>;
};

export type processSelectCBMeta =
  | processSelectCBMetaArray
  | processSelectCBMetaObject;

export type processSelectCB = Promise<processSelectCBMeta>;

export function processSelect(
  store: IDBObjectStore,
  qry: OprationContext & validDataType,
  joinQry: joinMergeQry = {}
): processSelectCB {
  const { mergeTableOptions } = qry;
  // debugger;
  let where = qry.where;
  // 中间表数据
  const { joinTableList, joinMergeTableName } = joinQry!;
  const currentJoinMergeTableName =
    joinMergeTableName?.concat(store.name).trim() || store.name;
  if (isExistJoinQry(qry)) {
    // join执行时判断where中是否有关联的条件
    where = tableWhereCondition(store.name, qry.where!);
  }
  if (!getLength(where!)) {
    return processSelectAll(store, qry, joinQry);
  }
  const { simpleWhere, joinWhere } = splitWhere(where!, qry._tables!);
  const processJoinTableData = (res: Array<PromiseSettledResult<any>>) => {
    function mergeData(
      tmpTable: Array<PromiseSettledResult<any>> = [],
      currentTable: Array<PromiseSettledResult<any>> = [],
      type: JOIN_TYPE_ENUM = JOIN_TYPE_ENUM.JOIN
    ) {
      if (!getLength(tmpTable) || !getLength(currentTable)) return [];
      // if (!getLength(tmpTable)) return currentTable;
      // if (!getLength(currentTable)) return tmpTable;
      // join逻辑
      // debugger;
      const mergeData = processJoinLogic(
        clone(tmpTable),
        clone(currentTable),
        transformTrueWhere(
          clone(joinWhere),
          mergeTableOptions,
          store.name,
          qry.from!
        ),
        type,
        function (bol: boolean, key: string, value: any, changeKey: string) {
          if (!bol) return false;
          mergeTableOptions.modifyTableField(store.name, key, changeKey);
        }
      );

      console.log('lxh---merge result::', qry, mergeData);
      return mergeData;
    }
    mergeTableOptions.add(store.name, res);
    // 将join表字段映射进去
    return mergeData(joinTableList!, res, joinQry.type);
  };
  const cbFn = (res: Array<PromiseSettledResult<any>>) => {
    if (!getLength(joinWhere)) {
      const { mergeTableOptions } = qry;
      mergeTableOptions.add(store.name, res);
      return {
        tableName: currentJoinMergeTableName,
        result: getPromoseSettledResult(res)
      };
    }

    return {
      tableName: currentJoinMergeTableName,
      result: processJoinTableData(getPromoseSettledResult(res))
    };
  };
  const schedulerFn = function <T>(this: T) {
    return promise(res => {
      res!();
    });
  };
  const whereInstance = new WhereManager(simpleWhere, schedulerFn);
  return whereInstance
    .setCtx({ ...qry, store })
    .execute()
    .then(cbFn);
}

export function processSelectAll(
  store: IDBObjectStore,
  uniteCondition?: OprationContext,
  joinQry?: joinMergeQry
): Promise<any> {
  return promise((res, rej) => {
    const request = store.openCursor();
    const result: Array<IDBCursorWithValue> = [];
    request.onsuccess = function () {
      const curson = request.result;
      if (curson?.value) {
        result.push(curson.value);
      } else {
        if (uniteCondition?.mergeTableOptions) {
          uniteCondition.mergeTableOptions.add(store.name, result);
        }
        res!(result);
      }
      curson?.continue();
    };
    request.onerror = function (event) {
      rej!(event);
    };
  });
}
