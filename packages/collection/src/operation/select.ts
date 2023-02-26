import { JOIN_TYPE_ENUM } from '@webdb/core';
import {
  assignJoin,
  clone,
  getLength,
  hasOwn,
  isString,
  minusRepeatSuffix,
  promise
} from '@webdb/shared';
import {
  BaseQry,
  joinMergeQry,
  joinMeta,
  OprationContext,
  PromiseSettledResult
} from '.';
import {
  getPromoseSettledResult,
  isExistJoinQry,
  splitWhere,
  tableWhereCondition
} from '../help';
import { WhereManager } from './where';
import { processJoinLogic } from './join';

export interface SelectType extends BaseQry {
  from?: string;
}

export type diffParmMeta = {
  field: string;
  tmpField: string;
};

export type processSelectCBMetaArray = Array<PromiseSettledResult<any>>;

export type processSelectCBMetaObject = {
  tableName: string;
  result: Array<PromiseSettledResult<any>>;
};

export type processSelectCBMeta =
  | processSelectCBMetaArray
  | processSelectCBMetaObject;

export type processSelectCB = Promise<processSelectCBMeta>;

function getBaseParm(
  where: Array<joinMeta>,
  storeName: string,
  tmpTableName: string
): Array<Array<diffParmMeta>> {
  const whereObj = [];
  // const transformObj = true;
  for (let j = 0; j < where.length; j++) {
    const whereItem = where[j];
    const fieldMeta = [];
    for (const key in whereItem) {
      const whereItemMeta = whereItem[key];
      const reg = new RegExp(`^(${storeName}\\.)(\\w+)`, 'i');
      if (!hasOwn(whereItemMeta, 'value')) continue;
      const vTableName = whereItemMeta.value.split('.').shift();
      if (!new RegExp(`\\w*${vTableName}\\w*`, 'i').test(tmpTableName))
        continue;
      // const kf = reg.test(key) && key.replace(reg, '$2');
      // const vf =
      //   reg.test(whereItemMeta.value) && whereItemMeta.value.replace(reg, '$2');
      const kf = reg.test(key);
      const vf = reg.test(whereItemMeta.value);
      if (!kf && !vf) continue;
      // kf && fieldMeta.push(kf);
      // vf && fieldMeta.push(vf);
      kf && fieldMeta.push({ field: key, tmpField: whereItemMeta.value });
      vf &&
        fieldMeta.push({
          field: whereItemMeta.value,
          tmpField: key
        });
    }
    fieldMeta.length && whereObj.push(fieldMeta);
  }
  // console.log('lxh--whereObj:::', whereObj);
  return whereObj;
}

function getCurrentField(field: string) {
  if (!field || !isString(field)) return '';
  const arr = field.split('.');
  const name = getLength(arr) <= 1 ? arr.shift() : arr.slice(1).join('.');
  return minusRepeatSuffix(name!);
}
function diffStoreMeta(
  tmpStoreMeta: object,
  meta: object,
  parmList: Array<Array<diffParmMeta>>
) {
  // debugger;
  let isMerge = true;
  for (let i = 0; i < parmList.length; i++) {
    const parmMeta = parmList[i];
    let isSuccess = true;
    for (let j = 0; j < parmMeta.length; j++) {
      const item = parmMeta[j];
      const currField = getCurrentField(item.field);
      const tmpField = getCurrentField(item.tmpField);
      if (!hasOwn(tmpStoreMeta, tmpField) || !hasOwn(meta, tmpField)) {
        isSuccess = false;
        continue;
      }
      if (tmpStoreMeta[tmpField] !== meta[currField]) {
        isSuccess = false;
        continue;
      }
    }
    isMerge = isSuccess;
  }
  return isMerge ? assignJoin(tmpStoreMeta, meta) : false;
}

export function processSelect(
  store: IDBObjectStore,
  qry: OprationContext,
  joinQry: joinMergeQry = {}
): processSelectCB {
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
    return processSelectAll(store, joinQry);
  }
  const { simpleWhere, joinWhere } = splitWhere(where!, qry._tables!);
  const processJoinTableData = (res: Array<PromiseSettledResult<any>>) => {
    function mergeData(
      tmpTable: Array<PromiseSettledResult<any>> = [],
      currentTable: Array<PromiseSettledResult<any>> = [],
      type: JOIN_TYPE_ENUM = JOIN_TYPE_ENUM.JOIN
    ) {
      // debugger;
      // const tmpTable = ('value' in tmpData[0] && tmpData[0].value) || [];
      // const currentTable = ('value' in data[0] && data[0].value) || [];
      if (!getLength(tmpTable)) return [currentTable];
      if (!getLength(currentTable)) return [tmpTable];

      console.log(
        'lxh---mergedata::::11111111',
        tmpTable,
        currentTable,
        type,
        joinWhere,
        currentJoinMergeTableName
      );
      // join逻辑
      const mergeData = processJoinLogic(
        clone(tmpTable),
        clone(currentTable),
        clone(joinWhere),
        type
      );

      console.log('lxh---merge result::', qry, mergeData);
      return mergeData;
    }
    return mergeData(joinTableList!, res, joinQry.type);
  };
  const cbFn = (res: Array<PromiseSettledResult<any>>) => {
    if (!getLength(joinWhere))
      return {
        tableName: currentJoinMergeTableName,
        result: getPromoseSettledResult(res)
      };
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
        res!(result);
      }
      curson?.continue();
    };
    request.onerror = function (event) {
      rej!(event);
    };
  });
}
