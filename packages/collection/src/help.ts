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
  const option = clone(enterOption);
  if (!enterOption.from) {
    return undefined;
  }
  const tables: Array<Field> | undefined = normalizeFrom(enterOption);
  if (!tables) {
    return undefined;
  }
  option._tables = tables.slice(0).map((table: Field) => {
    !option.tMap && (option.tMap = new Map());
    option.tMap.set(table.name, table);
    return table;
  });
  option.from = tables[0].name;
  if (enterOption.join?.length) {
    enterOption.join.forEach(join => {
      join &&
        join.name &&
        option._tables.push(join.name) &&
        option.tMap.set(join.name, true);
    });
  }
  if (tables.length > 1) {
    !option.join && (option.join = []);
    for (let index = 0; index < tables.length; index++) {
      const table = tables[index];
      option.join.push({ name: table, type: JoinType.INNER_JOIN });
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
