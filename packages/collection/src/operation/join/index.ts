import { JoinType } from '@webdb/core';
import { hasOwn, isEqual, assignJoin, clone } from '@webdb/shared';
import { getNakedValue } from '../../help';
import { WhereQryValueObj } from '../where';
import { noop } from '../../../../core/src/utils';
import { joinMeta } from '..';

function isInnerJoin(type: JoinType) {
  const types = [JoinType.JOIN, JoinType.CROSS_JOIN, JoinType.INNER_JOIN];
  return types.indexOf(type) > -1;
}
function cleanObject(object: object) {
  for (const key in object) {
    object[key] = '';
  }
  return object;
}

function isLeftJoin(type: JoinType) {
  return type === JoinType.LEFT_JOIN || type === JoinType.LEFT_OUT_JOIN;
}

function isRightJoin(type: JoinType) {
  return type === JoinType.RIGHT_JOIN || type === JoinType.RIGHT_OUT_JOIN;
}
function cleanObjV(obj: object) {
  for (const key in obj) {
    obj[key] = '';
  }
  return obj;
}

function processPushUnJoin(
  leftItem: object,
  rightItem: object,
  eqType: JoinType,
  transitionTable = false,
  cb = noop
) {
  switch (eqType) {
    case JoinType.LEFT_JOIN:
    case JoinType.LEFT_OUT_JOIN:
    case JoinType.RIGHT_JOIN:
    case JoinType.RIGHT_OUT_JOIN:
      return assignJoin(
        leftItem,
        cleanObject(rightItem),
        function (bol: boolean, key: string, value: unknown, newKey: string) {
          if (!bol) return;
          cb(true, key, value, newKey, transitionTable);
        }
      );

    default:
      return false;
  }
}

function processMerge(
  originObj: object,
  targetObj: object,
  key: string,
  v: WhereQryValueObj,
  eqType: JoinType,
  transitionTable = false,
  cb = noop
) {
  // debugger;
  let { attr, value } = v;
  key = getNakedValue(key)!; // lxh---??这儿要转换成临时表中真正的字段
  value = getNakedValue(value)!;
  // 是否考虑join连接？？？
  if (!hasOwn(originObj, key) || !hasOwn(targetObj, value as string))
    return false;

  if (isRightJoin(eqType)) {
    const t = key;
    key = value as string;
    value = t;
  }

  let bol = false;
  switch (attr) {
    case '=':
      // 一般情况下，条件值应该为基本类型。后续考虑其他类型: > < >= <= ...
      bol = isEqual(originObj[key], targetObj[value]);
      break;
    default:
      bol = false;
  }
  // lxh---??? 如果是left join 或者是right join的话，是不是必须合并？？？
  if (bol) {
    if (transitionTable) {
      const tmp = originObj;
      originObj = targetObj;
      targetObj = tmp;
    }
    return assignJoin(
      originObj,
      targetObj,
      function (bol: boolean, key: string, value: unknown, newKey: string) {
        if (!bol) return false;
        cb(true, key, value, newKey, transitionTable);
      }
    );
  }
  return bol;
}

function mergeItem(
  originObj: object,
  targetObj: object,
  parm: Array<joinMeta>,
  eqType: JoinType,
  transitionTable = false,
  cb = noop
) {
  let eqV: boolean | object = false;
  // debugger;
  for (let index = 0; index < parm.length; index++) {
    const parmMeta = parm[index];
    for (const key in parmMeta) {
      const v = parmMeta[key];
      eqV = processMerge(
        originObj,
        targetObj,
        key,
        v as WhereQryValueObj,
        eqType,
        transitionTable,
        cb
      );
      if (!eqV) return;
    }
  }
  return eqV;
}

/**
 * 选择驱动表
 * @param tb1
 * @param tb2
 * @param eqType join condition
 * @returns
 */
const chooseBaseTable = (
  tb1: Array<object>,
  tb2: Array<object>,
  eqType: JoinType
) => {
  return isInnerJoin(eqType)
    ? tb1.length > tb2.length
      ? {
          baseTable: tb2,
          driveTable: tb1,
          transitionTable: true
        }
      : {
          baseTable: tb1,
          driveTable: tb2,
          transitionTable: false
        }
    : isLeftJoin(eqType)
    ? {
        baseTable: tb1,
        driveTable: tb2,
        transitionTable: false
      }
    : isRightJoin(eqType)
    ? {
        baseTable: tb2,
        driveTable: tb1,
        transitionTable: true
      }
    : {
        baseTable: tb1,
        driveTable: tb2,
        transitionTable: false
      };
};

const processJoinLogic = (
  table: Array<object>,
  currentTable: Array<object>,
  where: Array<joinMeta>,
  eqType: JoinType,
  cb = noop
) => {
  const { baseTable, driveTable, transitionTable } = chooseBaseTable(
    table,
    currentTable,
    eqType
  );
  const origin = [];
  for (let index = 0; index < baseTable.length; index++) {
    // debugger;
    const baseTableItem = baseTable[index];
    let isEq = false;
    for (let index = 0; index < driveTable.length; index++) {
      const rightItem = driveTable[index];
      const eq = mergeItem(
        clone(baseTableItem),
        rightItem,
        where,
        eqType,
        transitionTable,
        cb
      );
      if (eq) {
        origin.push(eq);
        isEq = true;
      }
    }
    if (!isEq && !isInnerJoin(eqType)) {
      // debugger;
      // 非 inner join
      const result = processPushUnJoin(
        baseTableItem,
        driveTable[0],
        eqType,
        transitionTable,
        cb
      );
      result && origin.push(result);
    }
  }
  return origin;
};

export { processJoinLogic };
