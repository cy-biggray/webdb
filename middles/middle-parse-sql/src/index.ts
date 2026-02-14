import { Context, get, isRequestContext, MiddleContext } from '@dswda/shared';
import Parser from '@dswda/parser';
import { SupportCapacity } from '@dswda/types';
import type { collectionMethod } from '@dswda/types';

type MiddlewareNext = () => unknown;
type ParserInstance = {
  parse(sql: string): unknown;
};
type ParserCtor = new () => ParserInstance;
type SqlOperationType = Extract<
  collectionMethod,
  'select' | 'insert' | 'update' | 'del'
>;
const parser = new (Parser as unknown as ParserCtor)();

type SqlMetaRecord = Record<string, unknown>;

function isRecord(value: unknown): value is SqlMetaRecord {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function pickTableMeta(
  value: unknown
): { name: string; as?: string } | undefined {
  if (typeof value === 'string' && value) {
    return { name: value };
  }
  if (Array.isArray(value)) {
    return pickTableMeta(value[0]);
  }
  if (!isRecord(value) || typeof value.name !== 'string' || !value.name) {
    return undefined;
  }
  return {
    name: value.name,
    as: typeof value.as === 'string' && value.as ? value.as : undefined
  };
}

function normalizeSqlFields(value: unknown) {
  if (!Array.isArray(value)) {
    return undefined;
  }
  const fields = value
    .map(item => {
      if (!isRecord(item) || typeof item.name !== 'string' || !item.name) {
        return undefined;
      }
      return {
        name: item.name,
        as: typeof item.as === 'string' ? item.as : ''
      };
    })
    .filter((item): item is { name: string; as: string } => !!item);
  return fields.length ? fields : undefined;
}

function normalizeSqlWhere(value: unknown) {
  return Array.isArray(value) ? value : undefined;
}

function normalizeSqlJoin(value: unknown) {
  if (!Array.isArray(value)) {
    return undefined;
  }
  const joins = value
    .map(item => {
      if (!isRecord(item) || typeof item.name !== 'string' || !item.name) {
        return undefined;
      }
      const joinMeta: SqlMetaRecord = {
        name: item.name
      };
      if (typeof item.as === 'string' && item.as) {
        joinMeta.as = item.as;
      }
      if (typeof item.type === 'string' && item.type) {
        joinMeta.type = item.type.toLowerCase();
      }
      const on = normalizeSqlWhere(item.on);
      if (on?.length) {
        joinMeta.on = on;
      }
      return joinMeta;
    })
    .filter((item): item is SqlMetaRecord => !!item);
  return joins.length ? joins : undefined;
}

function normalizeSqlOrder(value: unknown) {
  const orderMeta = Array.isArray(value) ? value[0] : value;
  if (!isRecord(orderMeta) || typeof orderMeta.field !== 'string') {
    return undefined;
  }
  return {
    field: orderMeta.field,
    sequence:
      typeof orderMeta.sequence === 'string'
        ? orderMeta.sequence.toLowerCase()
        : undefined
  };
}

function normalizeSqlLimit(value: unknown) {
  if (typeof value === 'string' && value) {
    return value;
  }
  if (typeof value === 'number') {
    return String(value);
  }
  if (Array.isArray(value) && value.length) {
    return value.join(',');
  }
  return undefined;
}

function normalizeSqlUpdateSet(value: unknown) {
  if (isRecord(value)) {
    return value;
  }
  if (!Array.isArray(value)) {
    return undefined;
  }
  const normalizedSet = value.reduce<SqlMetaRecord>((result, item) => {
    if (!isRecord(item) || !isRecord(item.key)) {
      return result;
    }
    const keyName = typeof item.key.name === 'string' ? item.key.name : '';
    if (!keyName) {
      return result;
    }
    result[keyName] = item.value;
    return result;
  }, {});
  return Object.keys(normalizedSet).length ? normalizedSet : undefined;
}

function normalizeSelectOptions(parseOptions: unknown) {
  if (!isRecord(parseOptions)) {
    return parseOptions;
  }
  const fromMeta = pickTableMeta(parseOptions.from);
  if (!fromMeta) {
    return parseOptions;
  }
  const normalizedOptions: SqlMetaRecord = {
    from: fromMeta.name
  };
  if (fromMeta.as) {
    normalizedOptions.as = fromMeta.as;
  }
  const fields = normalizeSqlFields(parseOptions.fields);
  if (fields) {
    normalizedOptions.fields = fields;
  }
  const join = normalizeSqlJoin(parseOptions.join);
  if (join) {
    normalizedOptions.join = join;
  }
  const where = normalizeSqlWhere(parseOptions.where);
  if (where) {
    normalizedOptions.where = where;
  }
  if (typeof parseOptions.groupBy === 'string' && parseOptions.groupBy) {
    normalizedOptions.groupBy = parseOptions.groupBy;
  }
  if (typeof parseOptions.having === 'string' && parseOptions.having) {
    normalizedOptions.having = parseOptions.having;
  }
  const order = normalizeSqlOrder(parseOptions.order);
  if (order) {
    normalizedOptions.order = order;
  }
  const limit = normalizeSqlLimit(parseOptions.limit);
  if (limit) {
    normalizedOptions.limit = limit;
  }
  return normalizedOptions;
}

function normalizeInsertOptions(parseOptions: unknown) {
  if (!isRecord(parseOptions)) {
    return parseOptions;
  }
  const tableMeta = pickTableMeta(parseOptions.into);
  if (!tableMeta || !Array.isArray(parseOptions.values)) {
    return parseOptions;
  }
  return {
    into: tableMeta.name,
    values: parseOptions.values
  };
}

function normalizeUpdateOptions(parseOptions: unknown) {
  if (!isRecord(parseOptions)) {
    return parseOptions;
  }
  const tableMeta = pickTableMeta(parseOptions.from);
  const updateSet = normalizeSqlUpdateSet(parseOptions.set);
  if (!tableMeta || !updateSet) {
    return parseOptions;
  }
  const normalizedOptions: SqlMetaRecord = {
    from: tableMeta.name,
    set: updateSet
  };
  const where = normalizeSqlWhere(parseOptions.where);
  if (where) {
    normalizedOptions.where = where;
  }
  return normalizedOptions;
}

function normalizeDeleteOptions(parseOptions: unknown) {
  if (!isRecord(parseOptions)) {
    return parseOptions;
  }
  const tableMeta = pickTableMeta(parseOptions.from);
  if (!tableMeta) {
    return parseOptions;
  }
  const normalizedOptions: SqlMetaRecord = {
    from: tableMeta.name
  };
  const where = normalizeSqlWhere(parseOptions.where);
  if (where) {
    normalizedOptions.where = where;
  }
  return normalizedOptions;
}

function normalizeSqlOptions(
  type: SqlOperationType,
  parseOptions: unknown
): unknown {
  switch (type) {
    case SupportCapacity.SELECT:
      return normalizeSelectOptions(parseOptions);
    case SupportCapacity.INSERT:
      return normalizeInsertOptions(parseOptions);
    case SupportCapacity.UPDATE:
      return normalizeUpdateOptions(parseOptions);
    case SupportCapacity.DELETE:
      return normalizeDeleteOptions(parseOptions);
    default:
      return parseOptions;
  }
}

function getSqlOperationType(sql: string): SqlOperationType | undefined {
  const normalizedSql = sql.trim().toLowerCase();
  if (normalizedSql.startsWith('select')) {
    return SupportCapacity.SELECT as SqlOperationType;
  }
  if (normalizedSql.startsWith('insert')) {
    return SupportCapacity.INSERT as SqlOperationType;
  }
  if (normalizedSql.startsWith('update')) {
    return SupportCapacity.UPDATE as SqlOperationType;
  }
  if (normalizedSql.startsWith('delete')) {
    return SupportCapacity.DELETE as SqlOperationType;
  }
  return undefined;
}

function processRequest(context: MiddleContext) {
  const contextResult = get<MiddleContext['result'] | undefined>(
    context,
    'result'
  );
  const params = get<unknown[] | undefined>(contextResult, 'data');
  const param = Array.isArray(params) ? params[0] : undefined;
  const type = get<string, string>(contextResult, 'type', '');

  if (!param || typeof param !== 'string' || type !== 'sql') return context;
  const operationType = getSqlOperationType(param);
  if (!operationType) {
    throw new Error('parse sql fail');
  }
  let parseOptions: unknown = {};
  try {
    parseOptions = parser.parse(param);
  } catch (error) {
    throw new Error('parse sql fail');
  }
  const normalizedOptions = normalizeSqlOptions(operationType, parseOptions);
  context.result = {
    type: operationType,
    data: [normalizedOptions]
  };
  return context;
}

function setup(context: Context, next: MiddlewareNext) {
  if (!context.request) {
    return next();
  }
  if (!isRequestContext(context.request!)) {
    return next();
  }
  processRequest(context.request!);
  next();
}
function parseSql() {
  return {
    name: '@dswda/middle-parse-sql',
    model: 'pre',
    setup
  };
}
export default parseSql;
