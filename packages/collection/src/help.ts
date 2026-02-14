import {
  DataBase,
  QueryOptions,
  UpdateType,
  SelectOption,
  JoinType,
  DeleteType,
  Field,
  ReturnType,
  ReturnResult
} from '@dswda/types';
import { clone, isObject, isString, isUnf } from '@dswda/shared';

export function normalizeParm(qry: DataBase) {
  if (!qry || qry.dname) return false;
}

function normalizeFrom(queryOptions: QueryOptions): Array<Field> | undefined {
  const { from, as } = queryOptions;
  if (!from) return undefined;
  if (isString(from)) return [{ name: from as string, as: as || '' }];

  return undefined;
}

export function checkSelectOptions(
  enterOption: QueryOptions
): SelectOption | undefined {
  if (!enterOption || !isObject(enterOption)) return undefined;
  if (!enterOption.from) {
    return undefined;
  }
  const tables: Array<Field> | undefined = normalizeFrom(enterOption);
  if (!tables) {
    return undefined;
  }
  const tableList = tables.slice(0);
  const option: SelectOption = {
    ...clone(enterOption),
    from: tables[0].name,
    _tables: tableList,
    tMap: new Map()
  };
  tableList.forEach((table: Field) => {
    option.tMap.set(table.name, table);
  });
  option.from = tables[0].name;
  if (enterOption.join?.length) {
    enterOption.join.forEach(join => {
      if (!join?.name) {
        return;
      }
      option._tables?.push({ name: join.name });
      option.tMap.set(join.name, { name: join.name });
    });
  }
  if (tables.length > 1) {
    !option.join && (option.join = []);
    for (let index = 0; index < tables.length; index++) {
      const table = tables[index];
      option.join.push({ name: table.name, type: JoinType.INNER_JOIN });
    }
  }
  return option;
}

export function checkUpdateOption(updateOption: UpdateType) {
  let returnOptions: ReturnResult<UpdateType>;
  if (!updateOption.from || !updateOption.set || !isObject(updateOption.set)) {
    returnOptions = {
      type: ReturnType.ERROR,
      message: 'Invalid parameter'
    };
    return returnOptions;
  }
  if (!updateOption.where) {
    returnOptions = {
      type: ReturnType.NONE,
      data: updateOption
    };
    return returnOptions;
  }
  return {
    type: ReturnType.PARAM,
    data: updateOption
  };
}

/**
 * @param deleteOption
 * @returns
 */
export function checkDeleteOption(
  deleteOption?: DeleteType | string
): ReturnResult<DeleteType | string> {
  let returnOption: ReturnResult<DeleteType | string>;
  if (isUnf(deleteOption)) {
    returnOption = {
      type: ReturnType.ERROR,
      message: 'The parameter cannot be undefined'
    };
    return returnOption;
  }
  if (isString(deleteOption)) {
    returnOption = {
      type: ReturnType.NONE,
      data: {
        from: deleteOption as string
      }
    };
    return returnOption;
  }
  if (!isObject(deleteOption!)) {
    returnOption = {
      type: ReturnType.NONE,
      data: 'The parameter must be an object'
    };
    return returnOption;
  }
  if ((deleteOption as DeleteType)?.where) {
    returnOption = {
      type: ReturnType.PARAM,
      data: deleteOption
    };
    return returnOption;
  }
  return {
    type: ReturnType.NONE,
    data: deleteOption
  };
}
