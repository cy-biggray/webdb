import { arrayToMap, hasOwn, isObject, isString } from '@dswda/shared';
import { Field } from '@dswda/types';

export function processFields(
  queryData: Array<object>,
  fields: Array<Field | string>
) {
  if (!queryData.length) {
    return queryData;
  }
  const fieldObject: Record<string, Field> = arrayToMap(
    fields,
    function (meta: Field | string) {
      if (isString(meta)) {
        return { meta: { name: meta, as: meta } };
      }
      if (isObject(meta)) {
        const { name, as = '' } = meta as Field;
        return { [(meta as Field).name]: { name, as: as || name } };
      }
      return undefined;
    }
  );

  return queryData.map(meta => fielterData(meta)).filter(Boolean);
  function fielterData(meta: Record<string, any>) {
    const result: Record<string, any> = {};
    for (const key in fieldObject) {
      if (!hasOwn(fieldObject, key)) {
        continue;
      }
      if (hasOwn(meta, key)) {
        result[fieldObject[key].as!] = meta[key];
      }
    }
    return result;
  }
}
