import { arrayToMap, hasOwn, isObject, isString } from '@dswda/shared';
import { Field } from '@dswda/types';

type QueryRecord = Record<string, unknown>;
type FieldMap = Record<string, Field>;

export function processFields(
  queryData: Array<QueryRecord>,
  fields: Array<Field | string>
): Array<QueryRecord> {
  if (!queryData.length) {
    return queryData;
  }
  const fieldObject = arrayToMap<Field | string, FieldMap>(fields, meta => {
    if (isString(meta)) {
      return { [meta]: { name: meta, as: meta } };
    }
    if (isFieldMeta(meta)) {
      const { name, as = '' } = meta;
      return { [name]: { name, as: as || name } };
    }
    return undefined;
  });

  return queryData.map(meta => filterData(meta as QueryRecord));
  function filterData(meta: QueryRecord): QueryRecord {
    const result: QueryRecord = {};
    for (const key in fieldObject) {
      if (!hasOwn(fieldObject, key)) {
        continue;
      }
      if (hasOwn(meta, key)) {
        result[fieldObject[key].as || fieldObject[key].name] = meta[key];
      }
    }
    return result;
  }
}

function isFieldMeta(meta: Field | string): meta is Field {
  return isObject(meta) && isString(meta.name);
}
