import { JoinType } from '@dswda/types';
import {
  hasOwn,
  clone,
  MultiValueQueryIndex,
  getLength,
  mergeObject,
  isUnf,
  assign,
  objectClean,
  isObject
} from '@dswda/shared';
import { CustomCursorValue } from '../../defination/store';
import TemporaryTableInfomationManagement from '../TemporaryTableInfomationManagement';
import { WhereRaw } from '../where/help';

function checkForFieldRepeatability(
  cursor: CustomCursorValue,
  hasField: Function,
  field?: string
) {
  let value: any;
  const { tableName, cursorValue } = cursor || {};
  if (field) {
    // @ts-ignore
    value = cursor[field];
  } else {
    value = cursorValue;
  }
  if (!isObject(value)) return;
  for (const key in value) {
    if (hasField(key)) {
      value[tableName + '.' + key] = value[key];
      delete value[key];
    }
  }
}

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
  const { cursorValue } = cursor;
  if (!cursorValue) return [];
  checkForFieldRepeatability(cursor, (field: string) =>
    hasOwn(temporaryTableData[0], field)
  );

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
    const raw: WhereRaw = whereRawList[index];
    let curValue: any = [];
    const {
      find: findValue,
      value,
      search: searchValue
    } = getCurValue(cursorValue, raw, temporaryTableData, tableIndex);

    if (searchValue) {
      // todo... 先统一clone一下。后面会根据情况在取数据的地方clone
      findValue && (findResult = findResult.concat(clone(value)));
      continue;
    }
    if (!findValue) return [];
    curValue = value;

    if (findResult.length) {
      findResult = findResult.filter((item: Record<typeof raw.v, any>) => {
        const res = item[raw.v] === curValue;
        return res;
      });
      continue;
    }
    if (isSearch) {
      return [];
    }

    const resultRawIndexData = tableIndex!.get(raw.vStore + '.' + raw.v);
    if (!resultRawIndexData) return [];
    const find = resultRawIndexData[curValue];
    if (!find) return [];
    // todo... 先统一clone一下。后面会根据情况在取数据的地方clone
    findResult = findResult.concat(clone(find));
    isSearch = true;
  }
  return !findResult.length
    ? []
    : findResult.map(item => assign(item, cursorValue));
}

type FindValue = {
  find: boolean;
  value?: any;
  search: boolean; // 是否搜索临时表数据
};
function findKStore(cursorValue: Record<string, any>, whereRaw: WhereRaw) {
  if (!cursorValue) return undefined;
  // todo... 没有精确匹配
  return (
    cursorValue[whereRaw.k] || cursorValue[whereRaw.kStore + '.' + whereRaw.k]
  );
}
function findVStore(cursorValue: Record<string, any>, whereRaw: WhereRaw) {
  if (!cursorValue) return undefined;
  // todo... 没有精确匹配
  return (
    cursorValue[whereRaw.v] || cursorValue[whereRaw.vStore + '.' + whereRaw.v]
  );
}

function getCurValue(
  cursorValue: Record<string, any>,
  whereRaw: WhereRaw,
  temporaryTableData: Array<object>,
  tableIndex?: MultiValueQueryIndex | undefined
): FindValue {
  let value: Array<any> = [];

  function findTemporaryTableData(whereRaw: WhereRaw): FindValue {
    if (!tableIndex) {
      const result = temporaryTableData.filter(
        item => !isUnf(findVStore(item, whereRaw))
      );
      return { find: !!result.length, value: result, search: true };
    }
    const has =
      tableIndex!.has(whereRaw.v) ||
      tableIndex.has(whereRaw.vStore + '.' + whereRaw.v);
    if (!has) {
      return { find: false, search: true };
    }
    const collectionResult =
      tableIndex.get(whereRaw.v) ||
      tableIndex.get(whereRaw.vStore + '.' + whereRaw.v);
    const value =
      (collectionResult && collectionResult[whereRaw.originValue]) || [];
    return { find: true, value, search: true };
  }
  if (!hasOwn(whereRaw, 'originValue')) {
    value = findKStore(cursorValue, whereRaw);
    return { find: true, value: [value].filter(Boolean), search: false };
  }
  if (!whereRaw.v && !whereRaw.k) {
    return { find: false, search: false };
  }
  if (whereRaw.v && whereRaw.k) {
    value = findKStore(cursorValue, whereRaw);
    return { find: true, value: [value].filter(Boolean), search: false };
  }
  if (whereRaw.k) {
    value = findKStore(cursorValue, whereRaw);
    return { find: true, value: [value].filter(Boolean), search: false };
  }
  if (whereRaw.v) {
    return findTemporaryTableData(whereRaw);
  }
  return { find: false, search: false };
  // return curValue;
}

export function processRightJoin(
  cursor: CustomCursorValue,
  temporaryTableData: Array<object>,
  temporaryTableInfomationManagement: TemporaryTableInfomationManagement,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex | undefined
) {
  const { cursorValue, violatingValue } = cursor;
  if (!cursorValue && !getLength(temporaryTableData)) {
    return [];
  }
  checkForFieldRepeatability(cursor, (field: string) =>
    temporaryTableInfomationManagement.hasField(field)
  );
  if (cursorValue && getLength(temporaryTableData)) {
    return diffData();
  }
  if (!cursorValue) {
    checkForFieldRepeatability(
      cursor,
      (field: string) => temporaryTableInfomationManagement.hasField(field),
      'violatingValue'
    );
    return [
      mergeObject(
        temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
        violatingValue
      )
    ];
  }

  if (!getLength(temporaryTableData)) {
    return [
      mergeObject(
        temporaryTableInfomationManagement.generateEmptyObjectsBaseedOnFields(),
        cursorValue
      )
    ];
  }

  function diffData() {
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
      getCurValue(cursorValue, whereRaw, temporaryTableData, tableIndex);
      if (whereRaw.originValue) {
        curValue = whereRaw.originValue;
      } else {
        curValue =
          cursorValue[whereRaw.k] ||
          cursorValue[whereRaw.kStore + '.' + whereRaw.k];
      }

      if (findResult.length) {
        findResult = findResult.filter(
          (item: Record<typeof whereRaw.v, any>) => {
            const res = item[whereRaw.v] === curValue;
            return res;
          }
        );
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
      // todo... 先统一clone一下。后面会根据情况在取数据的地方clone
      findResult = findResult.concat(clone(find));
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
  return [];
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
      cursorValue.forEach((value: Record<string, any>) => {
        // 55555
        for (const key in value) {
          if (hasOwn(raw, key)) {
            value[tableName + '.' + key] = value[key];
            delete value[key];
          }
        }
        result.push(mergeObject(raw, value));
      });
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
  function createEmptyObject(leftData: object): object {
    const emptyObjecgt =
      customTemporaryTableInfomationManagement!.generateEmptyObjectsBaseedOnFields(
        function (field: string) {
          if (hasOwn(leftData, field)) {
            return tableName + '.' + field;
          } else {
            return field;
          }
        }
      );
    return emptyObjecgt;
  }
  temporaryTableData.forEach(leftData => {
    let result: Array<object> = [];
    for (let index = 0; index < cursorValue.length; index++) {
      const rightData: object = cursorValue[index];
      const { skip, result: MultipleData } = matchesMultipleConditions(
        leftData,
        rightData
      );
      result = result.concat(MultipleData);
      if (skip) {
        break;
      }
    }
    if (!result.length) {
      list = list.concat(mergeObject(leftData, createEmptyObject(leftData)!));
    } else {
      list = list.concat(result);
    }
  });
  return list;

  function matchesMultipleConditions(
    leftData: Record<string, any>,
    rightData: Record<string, any>
  ) {
    const result: Array<any> = [];
    for (let index = 0; index < whereRawList.length; index++) {
      const whereRaw: WhereRaw = whereRawList[index];
      const rightValue = findKStore(rightData, whereRaw);
      const leftValue = findVStore(leftData, whereRaw);
      if (whereRaw.kStore && whereRaw.vStore) {
        if (leftValue !== rightValue) {
          return {
            skip: true,
            result: []
          };
        }
      } else {
        if (whereRaw.k) {
          (isUnf(rightValue) || rightValue !== whereRaw.originValue) &&
            objectClean(rightData, true);
          continue;
        }
        if (whereRaw.v && leftValue !== whereRaw.originValue) {
          return {
            skip: true,
            result: []
          };
        }
      }
    }
    if (!rightData || !leftData) {
      return { result: [], skip: false };
    }
    for (const key in rightData) {
      if (hasOwn(leftData, key)) {
        rightData[tableName + '.' + key] = rightData[key];
        delete rightData[key];
      }
    }
    result.push(mergeObject(leftData, rightData));
    return { result, skip: false };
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

  const { cursorValue } = cursor;

  if (!cursorValue) return [];
  checkForFieldRepeatability(cursor, (field: string) =>
    hasOwn(temporaryTableData[0], field)
  );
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
    const raw: WhereRaw = whereRawList[index];
    // const curValue =
    //   cursorValue[raw.k] ||
    //   cursorValue[raw.kStore + '.' + raw.k];
    let curValue: any = [];
    const {
      find: findValue,
      value,
      search: searchValue
    } = getCurValue(cursorValue, raw, temporaryTableData, tableIndex);

    if (searchValue) {
      // todo... 先统一clone一下。后面会根据情况在取数据的地方clone
      findValue && (findResult = findResult.concat(clone(value)));
      continue;
    }
    if (!findValue) return [];
    curValue = value;

    if (findResult.length) {
      findResult = findResult.filter((item: Record<string, any>) => {
        const res = item[raw.v] === curValue;
        return res;
      });
      continue;
    }
    if (isSearch) {
      return [];
    }

    const resultRawIndexData = tableIndex!.get(raw.vStore + '.' + raw.v);
    if (!resultRawIndexData) return [];
    const find = resultRawIndexData[curValue];
    if (!find) return [];
    // todo... 先统一clone一下。后面会根据情况在取数据的地方clone
    findResult = findResult.concat(clone(find));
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
