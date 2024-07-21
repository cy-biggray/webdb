import { JoinType } from '@webdb/core';
import {
  hasOwn,
  isEqual,
  assignJoin,
  clone,
  MultiValueQueryIndex,
  getLength,
  mergeObject
} from '@webdb/shared';
import { WhereQryValueObj } from '../where';
import { CustomCursorValue } from '../../defination/store';
import TemporaryTableInfomationManagement from '../TemporaryTableInfomationManagement';
import { WhereRaw } from '../where/help';

export function processJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<object>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex | undefined
) {
  if (!getLength(temporaryTableData)) {
    return [];
  }
  const { tableName, cursorValue } = cursor;
  if (!cursorValue) return [];
  for (const key in cursorValue) {
    if (Object.prototype.hasOwnProperty.call(temporaryTableData[0], key)) {
      cursorValue[tableName + '.' + key] = cursorValue[key];
      delete cursorValue[key];
    }
  }
  if (!getLength(whereRawList)) {
    const result: Array<object> = [];
    temporaryTableData.forEach(raw => {
      result.push(mergeObject(raw, cursorValue));
    });
    return result;
  }

  let findResult: Array<object> = [];
  let isSearch = false;
  for (let index = 0; index < whereRawList.length; index++) {
    const WhereRaw: WhereRaw = whereRawList[index];

    const curValue =
      cursorValue[WhereRaw.k] ||
      cursorValue[WhereRaw.kStore + '.' + WhereRaw.k];
    if (findResult.length) {
      findResult = findResult.filter(item => {
        const res = item[WhereRaw.v] === curValue;
        return res;
      });
      continue;
    }
    if (isSearch) {
      return [];
    }

    const resultRawIndexData = tableIndex!.get(
      WhereRaw.vStore + '.' + WhereRaw.v
    );
    if (!resultRawIndexData) return [];
    const find = resultRawIndexData[curValue];
    if (!find) return [];
    findResult = findResult.concat(find);
    isSearch = true;
  }
  return !findResult.length
    ? []
    : findResult.map(item => ({ ...item, ...cursorValue }));
}

function getCurValue(cursorValue: object, whereRaw: WhereRaw) {
  let curValue: any;
  if (!Object.prototype.hasOwnProperty.call(whereRaw, 'originValue')) {
    curValue =
      cursorValue[whereRaw.k] ||
      cursorValue[whereRaw.kStore + '.' + whereRaw.k];
    return curValue;
  }
  if (!whereRaw.v && !whereRaw.k) {
    return undefined;
  }
  if (whereRaw.v && whereRaw.k) {
    curValue =
      cursorValue[whereRaw.k] ||
      cursorValue[whereRaw.kStore + '.' + whereRaw.k];
    return curValue;
  }
  if (whereRaw.k) {
    return curValue[whereRaw.k];
  }
  if (whereRaw.v) {
    whereRaw.originValue;
  }
  return curValue;
}

export function processRightJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<object>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex | undefined
) {
  const { tableName, cursorValue } = cursor;
  if (!cursorValue) return [];
  for (const key in cursorValue) {
    if (temporaryTableInfomationManagement.hasField(key)) {
      cursorValue[tableName + '.' + key] = cursorValue[key];
      delete cursorValue[key];
    }
  }
  if (!getLength(temporaryTableData)) {
    return [
      mergeObject(
        temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
        cursorValue
      )
    ];
  }
  if (!getLength(whereRawList)) {
    const result: Array<object> = [];
    temporaryTableData.forEach(raw => {
      result.push(mergeObject(raw, cursorValue));
    });
    return result;
  }

  let findResult: Array<object> = [];
  let isSearch = false;
  for (let index = 0; index < whereRawList.length; index++) {
    const whereRaw: WhereRaw = whereRawList[index];

    let curValue: any;
    getCurValue(cursorValue, whereRaw);
    if (whereRaw.originValue) {
      curValue = whereRaw.originValue;
    } else {
      curValue =
        cursorValue[whereRaw.k] ||
        cursorValue[whereRaw.kStore + '.' + whereRaw.k];
    }

    if (findResult.length) {
      findResult = findResult.filter(item => {
        const res = item[whereRaw.v] === curValue;
        return res;
      });
      continue;
    }

    if (isSearch) {
      return [
        mergeObject(
          temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
          cursorValue
        )
      ];
    }

    const resultRawIndexData = tableIndex!.get(
      whereRaw.vStore + '.' + whereRaw.v
    );
    if (!resultRawIndexData) {
      return [
        mergeObject(
          temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
          cursorValue
        )
      ];
    }

    const find = resultRawIndexData[curValue];
    if (!find) {
      return [
        mergeObject(
          temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
          cursorValue
        )
      ];
    }
    findResult = findResult.concat(find);
    isSearch = true;
  }
  return !findResult.length
    ? [
        mergeObject(
          temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
          cursorValue
        )
      ]
    : findResult.map(item => ({ ...item, ...cursorValue }));
}

export function processLeftJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<object>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>
): Array<object> {
  if (!getLength(temporaryTableData)) {
    return [];
  }
  const {
    tableName,
    cursorValue,
    temporaryTableInfomationManagement: customTemporaryTableInfomationManagement
  } = cursor;
  if (!cursorValue) {
    const emptyField =
      customTemporaryTableInfomationManagement?.generateEmptyObjectsBaseedOnFields(
        function (field: string) {
          if (
            Object.prototype.hasOwnProperty.call(temporaryTableData[0], field)
          ) {
            return tableName + '.' + field;
          }
          return field;
        }
      );
    return temporaryTableData.map(item => {
      return mergeObject(item, emptyField!);
    });
  }

  if (!getLength(whereRawList)) {
    const result: Array<object> = [];
    temporaryTableData.forEach(raw => {
      result.push(mergeObject(raw, cursorValue));
    });
    return result;
  }

  return mergeTableDataByLeftJoin(
    cursor,
    temporaryTableData,
    temporaryTableInfomationManagement,
    whereRawList
  );
}

function mergeTableDataByLeftJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<object>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>
) {
  const {
    tableName,
    cursorValue,
    temporaryTableInfomationManagement: customTemporaryTableInfomationManagement
  } = cursor;
  let list: Array<object> = [];
  temporaryTableData.forEach(leftData => {
    let result: Array<object> = [];
    cursorValue.forEach((rightData: object) => {
      const tableList = matchesMultipleConditions(leftData, rightData);
      result = result.concat(tableList);
    });
    if (!result.length) {
      const emptyObjecgt =
        customTemporaryTableInfomationManagement?.generateEmptyObjectsBaseedOnFields(
          function (field: string) {
            if (Object.prototype.hasOwnProperty.call(leftData, field)) {
              return tableName + '.' + field;
            } else {
              return field;
            }
          }
        );
      list = list.concat(mergeObject(leftData, emptyObjecgt!));
    } else {
      list = list.concat(result);
    }
  });
  return list;

  function matchesMultipleConditions(leftData: object, rightData: object) {
    const result = [];
    for (let index = 0; index < whereRawList.length; index++) {
      const whereRaw: WhereRaw = whereRawList[index];
      const rightValue =
        rightData[whereRaw.k] || rightData[whereRaw.kStore + '.' + whereRaw.k];
      const leftValue =
        leftData[whereRaw.v] || leftData[whereRaw.vStore + '.' + whereRaw.v];
      if (leftValue !== rightValue) {
        return [];
      }
    }

    for (const key in rightData) {
      if (Object.prototype.hasOwnProperty.call(leftData, key)) {
        rightData[tableName + '.' + key] = rightData[key];
        delete rightData[key];
      }
    }
    result.push(mergeObject(leftData, rightData));
    return result;
  }
}

export function processCrossJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<object>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex | undefined
): Array<object> {
  if (!getLength(temporaryTableData)) {
    return [];
  }

  const { tableName, cursorValue } = cursor;

  if (!cursorValue) return [];
  for (const key in cursorValue) {
    if (Object.prototype.hasOwnProperty.call(temporaryTableData[0], key)) {
      cursorValue[tableName + '.' + key] = cursorValue[key];
      delete cursorValue[key];
    }
  }
  if (!getLength(whereRawList)) {
    const result: Array<object> = [];
    temporaryTableData.forEach(raw => {
      result.push(mergeObject(raw, cursorValue));
    });
    return result;
  }

  let findResult: Array<object> = [];
  let isSearch = false;
  for (let index = 0; index < whereRawList.length; index++) {
    const whereRaw: WhereRaw = whereRawList[index];
    const curValue =
      cursorValue[whereRaw.k] ||
      cursorValue[whereRaw.kStore + '.' + whereRaw.k];
    if (findResult.length) {
      findResult = findResult.filter(item => {
        const res = item[whereRaw.v] === curValue;
        return res;
      });
      continue;
    }
    if (isSearch) {
      return [];
    }

    const resultRawIndexData = tableIndex!.get(
      whereRaw.vStore + '.' + whereRaw.v
    );
    if (!resultRawIndexData) return [];
    const find = resultRawIndexData[curValue];
    if (!find) return [];
    findResult = findResult.concat(find);
    isSearch = true;
  }

  return !findResult.length
    ? []
    : findResult.map(item => ({ ...item, ...cursorValue }));
}

export function handingDifferentTypesOfJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<any>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex | undefined,
  joinType: JoinType = JoinType.CROSS_JOIN
): Array<object> {
  switch (joinType) {
    case JoinType.CROSS_JOIN:
      return processCrossJoin(
        cursor,
        temporaryTableData,
        temporaryTableInfomationManagement,
        whereRawList,
        tableIndex
      );
    case JoinType.JOIN:
    case JoinType.INNER_JOIN:
      return processJoin(
        cursor,
        temporaryTableData,
        temporaryTableInfomationManagement,
        whereRawList,
        tableIndex
      );
    case JoinType.LEFT_JOIN:
    case JoinType.LEFT_OUT_JOIN:
      return processLeftJoin(
        cursor,
        temporaryTableData,
        temporaryTableInfomationManagement,
        whereRawList
      );
    case JoinType.RIGHT_JOIN:
    case JoinType.RIGHT_OUT_JOIN:
      return processRightJoin(
        cursor,
        temporaryTableData,
        temporaryTableInfomationManagement,
        whereRawList,
        tableIndex
      );
    default:
      return [];
  }
}
