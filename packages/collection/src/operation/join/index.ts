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
import {
  CustomCursor,
  CursorRecord,
  CursorResult,
  CursorValue,
  hasCursorValue,
  hasViolatingValue,
  isCursorRecord
} from '../../definition/store';
import TempTable from '../TempTable';
import { WhereRaw } from '../where/help';

type JoinRecord = Record<string, unknown>;
type JoinValueField = 'cursorValue' | 'violatingValue';
type JoinIndexBucket = Record<string, CursorResult>;

function readIndexBucketValue(
  bucket: JoinIndexBucket | undefined,
  value: unknown
): CursorResult {
  if (!bucket) return [];
  return bucket[String(value)] || [];
}

function checkForFieldRepeatability(
  cursor: CustomCursor,
  hasField: (field: string) => boolean,
  field?: JoinValueField
) {
  let value: CursorValue | undefined;
  const { tableName, cursorValue } = cursor || {};
  if (field) {
    value = cursor[field];
  } else {
    value = cursorValue;
  }
  if (!isObject(value)) return;
  const recordValue = value as JoinRecord;
  for (const key in recordValue) {
    if (hasField(key)) {
      recordValue[tableName + '.' + key] = recordValue[key];
      delete recordValue[key];
    }
  }
}

export function processJoin(
  cursor: CustomCursor,
  temporaryTableData: CursorResult,
  tempTable: TempTable,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex<CursorRecord> | undefined
): CursorResult {
  if (!getLength(temporaryTableData)) {
    return [];
  }
  if (!hasCursorValue(cursor) || !isCursorRecord(cursor.cursorValue)) return [];
  const cursorValue = cursor.cursorValue;
  checkForFieldRepeatability(cursor, (field: string) =>
    hasOwn(temporaryTableData[0], field)
  );

  if (!getLength(whereRawList)) {
    const result: CursorResult = [];
    temporaryTableData.forEach(raw => {
      result.push(mergeObject(raw, cursorValue) as CursorRecord);
    });
    return result;
  }

  let findResult: CursorResult = [];
  let isSearch = false;
  for (let index = 0; index < whereRawList.length; index++) {
    const raw: WhereRaw = whereRawList[index];
    let curValue: unknown = [];
    const {
      find: findValue,
      value,
      search: searchValue
    } = getCurValue(cursorValue, raw, temporaryTableData, tableIndex);

    if (searchValue) {
      // 克隆数据避免引用问题
      const searchResult = Array.isArray(value)
        ? (clone(value) as CursorResult)
        : [];
      findValue && (findResult = findResult.concat(searchResult));
      continue;
    }
    if (!findValue) return [];
    curValue = value;

    if (findResult.length) {
      findResult = findResult.filter(item => {
        const joinItem = item as JoinRecord;
        const res = joinItem[raw.v] === curValue;
        return res;
      });
      continue;
    }
    if (isSearch) {
      return [];
    }

    const resultRawIndexData = tableIndex!.get(raw.vStore + '.' + raw.v);
    if (!resultRawIndexData) return [];
    const find = readIndexBucketValue(resultRawIndexData, curValue);
    if (!find) return [];
    // 克隆数据避免引用问题
    findResult = findResult.concat(clone(find));
    isSearch = true;
  }
  return !findResult.length
    ? []
    : findResult.map(item => assign(item, cursorValue) as CursorRecord);
}

type FindValue = {
  find: boolean;
  value?: unknown;
  search: boolean; // 是否搜索临时表数据
};
function findKStore(cursorValue: object, whereRaw: WhereRaw) {
  if (!isObject(cursorValue)) return undefined;
  const value = cursorValue as CursorRecord;
  // 优先使用短字段名，fallback 到带表名前缀的字段
  return value[whereRaw.k] || value[whereRaw.kStore + '.' + whereRaw.k];
}
function findVStore(cursorValue: object, whereRaw: WhereRaw) {
  if (!isObject(cursorValue)) return undefined;
  const value = cursorValue as CursorRecord;
  // 优先使用短字段名，fallback 到带表名前缀的字段
  return value[whereRaw.v] || value[whereRaw.vStore + '.' + whereRaw.v];
}

function getCurValue(
  cursorValue: CursorRecord,
  whereRaw: WhereRaw,
  temporaryTableData: CursorResult,
  tableIndex?: MultiValueQueryIndex<CursorRecord> | undefined
): FindValue {
  let value: unknown;

  function findTemporaryTableData(whereRaw: WhereRaw): FindValue {
    if (!tableIndex) {
      const result = temporaryTableData.filter(
        item => !isUnf(findVStore(item, whereRaw))
      );
      return { find: !!result.length, value: result, search: true };
    }
    const has =
      tableIndex.has(whereRaw.v) ||
      tableIndex.has(whereRaw.vStore + '.' + whereRaw.v);
    if (!has) {
      return { find: false, search: true };
    }
    const collectionResult =
      tableIndex.get(whereRaw.v) ||
      tableIndex.get(whereRaw.vStore + '.' + whereRaw.v);
    const value = readIndexBucketValue(collectionResult, whereRaw.originValue);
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
}

export function processRightJoin(
  cursor: CustomCursor,
  temporaryTableData: CursorResult,
  tempTable: TempTable,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex<CursorRecord> | undefined
): CursorResult {
  const cursorValue =
    hasCursorValue(cursor) && isCursorRecord(cursor.cursorValue)
      ? cursor.cursorValue
      : undefined;
  const violatingValue =
    hasViolatingValue(cursor) && isCursorRecord(cursor.violatingValue)
      ? cursor.violatingValue
      : undefined;
  if (!cursorValue && !getLength(temporaryTableData)) {
    return [];
  }
  const currentCursorValue = cursorValue as CursorRecord;
  const hasTemporaryField = (field: string) =>
    !!getLength(temporaryTableData) && hasOwn(temporaryTableData[0], field);
  checkForFieldRepeatability(cursor, hasTemporaryField);
  if (cursorValue && getLength(temporaryTableData)) {
    return diffData();
  }
  if (!cursorValue) {
    if (!violatingValue) {
      return [];
    }
    checkForFieldRepeatability(cursor, hasTemporaryField, 'violatingValue');
    return [
      mergeObject(
        tempTable.generateEmptyObjectsBaseedOnFields(),
        violatingValue
      ) as CursorRecord
    ];
  }
  if (!getLength(temporaryTableData)) {
    return [
      mergeObject(
        tempTable.generateEmptyObjectsBaseedOnFields(),
        currentCursorValue
      ) as CursorRecord
    ];
  }

  function diffData(): CursorResult {
    if (!getLength(whereRawList)) {
      const result: CursorResult = [];
      temporaryTableData.forEach(raw => {
        result.push(mergeObject(raw, currentCursorValue) as CursorRecord);
      });
      return result;
    }

    let findResult: CursorResult = [];
    let isSearch = false;
    for (let index = 0; index < whereRawList.length; index++) {
      const whereRaw: WhereRaw = whereRawList[index];

      let curValue: unknown;
      getCurValue(currentCursorValue, whereRaw, temporaryTableData, tableIndex);
      if (whereRaw.originValue) {
        curValue = whereRaw.originValue;
      } else {
        curValue =
          currentCursorValue[whereRaw.k] ||
          currentCursorValue[whereRaw.kStore + '.' + whereRaw.k];
      }

      if (findResult.length) {
        findResult = findResult.filter(item => {
          const joinItem = item as JoinRecord;
          const res = joinItem[whereRaw.v] === curValue;
          return res;
        });
        continue;
      }

      if (isSearch) {
        return [
          mergeObject(
            tempTable.generateEmptyObjectsBaseedOnFields(),
            currentCursorValue
          ) as CursorRecord
        ];
      }

      const resultRawIndexData = tableIndex!.get(
        whereRaw.vStore + '.' + whereRaw.v
      );
      if (!resultRawIndexData) {
        return [
          mergeObject(
            tempTable.generateEmptyObjectsBaseedOnFields(),
            currentCursorValue
          ) as CursorRecord
        ];
      }

      const find = readIndexBucketValue(resultRawIndexData, curValue);
      if (!find) {
        return [
          mergeObject(
            tempTable.generateEmptyObjectsBaseedOnFields(),
            currentCursorValue
          ) as CursorRecord
        ];
      }
      // 克隆数据避免引用问题
      findResult = findResult.concat(clone(find));
      isSearch = true;
    }
    return !findResult.length
      ? [
          mergeObject(
            tempTable.generateEmptyObjectsBaseedOnFields(),
            currentCursorValue
          ) as CursorRecord
        ]
      : findResult.map(item => ({ ...item, ...currentCursorValue }));
  }
  return [];
}

export function processLeftJoin(
  cursor: CustomCursor,
  temporaryTableData: CursorResult,
  tempTable: TempTable,
  whereRawList: Array<WhereRaw>
): CursorResult {
  if (!getLength(temporaryTableData)) {
    return [];
  }
  const {
    tableName,
    cursorValue,
    tempTable: customTemporaryTableManage
  } = cursor;
  if (!Array.isArray(cursorValue)) {
    const emptyField =
      customTemporaryTableManage?.generateEmptyObjectsBaseedOnFields(function (
        field: string
      ) {
        if (
          Object.prototype.hasOwnProperty.call(temporaryTableData[0], field)
        ) {
          return tableName + '.' + field;
        }
        return field;
      });
    return temporaryTableData.map(item => {
      return mergeObject(item, emptyField!) as CursorRecord;
    });
  }

  if (!getLength(whereRawList)) {
    const result: CursorResult = [];
    temporaryTableData.forEach(raw => {
      cursorValue.forEach((value: JoinRecord) => {
        // 55555
        for (const key in value) {
          if (hasOwn(raw, key)) {
            value[tableName + '.' + key] = value[key];
            delete value[key];
          }
        }
        result.push(mergeObject(raw, value) as CursorRecord);
      });
    });
    return result;
  }

  return mergeTableDataByLeftJoin(
    cursor,
    temporaryTableData,
    tempTable,
    whereRawList
  );
}

function mergeTableDataByLeftJoin(
  cursor: CustomCursor,
  temporaryTableData: CursorResult,
  tempTable: TempTable,
  whereRawList: Array<WhereRaw>
): CursorResult {
  const {
    tableName,
    cursorValue,
    tempTable: customTemporaryTableManage
  } = cursor;
  if (!Array.isArray(cursorValue)) {
    return [];
  }
  let list: CursorResult = [];
  function createEmptyObject(leftData: CursorRecord): CursorRecord {
    const emptyObjecgt =
      customTemporaryTableManage!.generateEmptyObjectsBaseedOnFields(function (
        field: string
      ) {
        if (hasOwn(leftData, field)) {
          return tableName + '.' + field;
        } else {
          return field;
        }
      });
    return emptyObjecgt;
  }
  temporaryTableData.forEach(leftData => {
    let result: CursorResult = [];
    for (let index = 0; index < cursorValue.length; index++) {
      const rightData: CursorRecord = cursorValue[index];
      const { skip, result: MultipleData } = matchesMultipleConditions(
        leftData,
        rightData
      );
      result = result.concat(MultipleData);
      if (skip) {
        // break;
        continue;
      }
    }
    if (!result.length) {
      list = list.concat(
        mergeObject(leftData, createEmptyObject(leftData)!) as CursorRecord
      );
    } else {
      list = list.concat(result);
    }
  });
  return list;

  function matchesMultipleConditions(
    leftData: JoinRecord,
    rightData: JoinRecord
  ) {
    const result: CursorResult = [];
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
    result.push(mergeObject(leftData, rightData) as CursorRecord);
    return { result, skip: false };
  }
}

export function processCrossJoin(
  cursor: CustomCursor,
  temporaryTableData: CursorResult,
  tempTable: TempTable,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex<CursorRecord> | undefined
): CursorResult {
  if (!getLength(temporaryTableData)) {
    return [];
  }

  const { cursorValue } = cursor;

  if (!cursorValue || !isCursorRecord(cursorValue)) return [];
  checkForFieldRepeatability(cursor, (field: string) =>
    hasOwn(temporaryTableData[0], field)
  );
  if (!getLength(whereRawList)) {
    const result: CursorResult = [];
    temporaryTableData.forEach(raw => {
      result.push(mergeObject(raw, cursorValue) as CursorRecord);
    });
    return result;
  }

  let findResult: CursorResult = [];
  let isSearch = false;
  for (let index = 0; index < whereRawList.length; index++) {
    const raw: WhereRaw = whereRawList[index];
    let curValue: unknown = [];
    const {
      find: findValue,
      value,
      search: searchValue
    } = getCurValue(cursorValue, raw, temporaryTableData, tableIndex);

    if (searchValue) {
      // 克隆数据避免引用问题
      const searchResult = Array.isArray(value)
        ? (clone(value) as CursorResult)
        : [];
      findValue && (findResult = findResult.concat(searchResult));
      continue;
    }
    if (!findValue) return [];
    curValue = value;

    if (findResult.length) {
      findResult = findResult.filter(item => {
        const joinItem = item as JoinRecord;
        const res = joinItem[raw.v] === curValue;
        return res;
      });
      continue;
    }
    if (isSearch) {
      return [];
    }

    const resultRawIndexData = tableIndex!.get(raw.vStore + '.' + raw.v);
    if (!resultRawIndexData) return [];
    const find = readIndexBucketValue(resultRawIndexData, curValue);
    if (!find) return [];
    // 克隆数据避免引用问题
    findResult = findResult.concat(clone(find));
    isSearch = true;
  }

  return !findResult.length
    ? []
    : findResult.map(item => ({ ...item, ...cursorValue }));
}

export function diffTypesOfJoin(
  cursor: CustomCursor,
  temporaryTableData: CursorResult,
  tempTable: TempTable,
  whereRawList: Array<WhereRaw>,
  tableIndex: MultiValueQueryIndex<CursorRecord> | undefined,
  joinType: JoinType = JoinType.CROSS_JOIN
): CursorResult {
  switch (joinType) {
    case JoinType.CROSS_JOIN:
      return processCrossJoin(
        cursor,
        temporaryTableData,
        tempTable,
        whereRawList,
        tableIndex
      );
    case JoinType.JOIN:
    case JoinType.INNER_JOIN:
      return processJoin(
        cursor,
        temporaryTableData,
        tempTable,
        whereRawList,
        tableIndex
      );
    case JoinType.LEFT_JOIN:
    case JoinType.LEFT_OUT_JOIN:
      return processLeftJoin(
        cursor,
        temporaryTableData,
        tempTable,
        whereRawList
      );
    case JoinType.RIGHT_JOIN:
    case JoinType.RIGHT_OUT_JOIN:
      return processRightJoin(
        cursor,
        temporaryTableData,
        tempTable,
        whereRawList,
        tableIndex
      );
    default:
      return [];
  }
}
