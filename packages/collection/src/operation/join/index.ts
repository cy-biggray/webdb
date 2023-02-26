import { JOIN_TYPE_ENUM } from '@webdb/core';
import { hasOwn, isEqual, assignJoin } from '@webdb/shared';
import { getNakedValue } from '../../help';
import { WhereQryAnd, WhereQryValueObj } from '../where';

function isInnerJoin(type: JOIN_TYPE_ENUM) {
  const types = [
    JOIN_TYPE_ENUM.JOIN,
    JOIN_TYPE_ENUM.CROSS_JOIN,
    JOIN_TYPE_ENUM.INNER_JOIN
  ];
  return types.indexOf(type) > -1;
}

function isLeftJoin(type: JOIN_TYPE_ENUM) {
  return (
    type === JOIN_TYPE_ENUM.LEFT_JOIN || type === JOIN_TYPE_ENUM.LEFT_OUT_JOIN
  );
}

function isRightJoin(type: JOIN_TYPE_ENUM) {
  return (
    type === JOIN_TYPE_ENUM.RIGHT_JOIN || type === JOIN_TYPE_ENUM.RIGHT_OUT_JOIN
  );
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
  eqType: JOIN_TYPE_ENUM
) {
  switch (eqType) {
    case JOIN_TYPE_ENUM.LEFT_JOIN:
    case JOIN_TYPE_ENUM.LEFT_OUT_JOIN:
    case JOIN_TYPE_ENUM.RIGHT_JOIN:
    case JOIN_TYPE_ENUM.RIGHT_OUT_JOIN:
      return assignJoin(leftItem, cleanObjV(rightItem));

    default:
      return false;
  }
}

function processMerge(
  originObj: object,
  targetObj: object,
  key: string,
  v: WhereQryValueObj,
  eqType: JOIN_TYPE_ENUM
) {
  let { attr, value } = v;
  key = getNakedValue(key)!;
  value = getNakedValue(value)!;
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
      // 一般情况下，条件值应该为基本类型。
      bol = isEqual(originObj[key], targetObj[value]);
      break;
    default:
      bol = false;
  }
  if (bol) {
    return assignJoin(originObj, targetObj);
  }
  return bol;
}

function mergeItem(
  originObj: object,
  targetObj: object,
  parm: Array<WhereQryAnd>,
  eqType: JOIN_TYPE_ENUM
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
        eqType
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
  eqType: JOIN_TYPE_ENUM
) => {
  return isInnerJoin(eqType)
    ? tb1.length > tb2.length
      ? {
          baseTable: tb2,
          driveTable: tb1
        }
      : {
          baseTable: tb1,
          driveTable: tb2
        }
    : isLeftJoin(eqType)
    ? {
        baseTable: tb1,
        driveTable: tb2
      }
    : isRightJoin(eqType)
    ? {
        baseTable: tb2,
        driveTable: tb1
      }
    : {
        baseTable: tb1,
        driveTable: tb2
      };
};

const processJoinLogic = (
  table: Array<object>,
  currentTable: Array<object>,
  where: Array<WhereQryAnd>,
  eqType: JOIN_TYPE_ENUM
) => {
  console.log('lxh---processJoinLogic', table, currentTable, where);
  const { baseTable, driveTable } = chooseBaseTable(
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
      const eq = mergeItem(baseTableItem, rightItem, where, eqType);
      if (eq) {
        origin.push(eq);
        isEq = true;
      }
    }
    if (!isEq && !isInnerJoin(eqType)) {
      // 非 inner join
      const result = processPushUnJoin(baseTableItem, driveTable[0], eqType);
      result && origin.push(result);
    }
  }
  console.log('lxh---6666666', origin);
  return origin;
};

export { processJoinLogic };
