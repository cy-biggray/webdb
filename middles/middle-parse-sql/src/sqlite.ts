/**
 * https://github.com/codeschool/sqlite-parser
 * 1. 比较大
 * 2. 返回的数据结构兼容太麻烦
 *
 * v1.x先这么写着吧，v2.x接入多表时一起修改
 */

import {
  assignJoin,
  getLength,
  isArray,
  isObject,
  isString
} from '@dswda/shared';
import { JoinType, SupportCapacity } from '@dswda/core';
// @ts-ignore
import parser from 'sqlite-parser';
import { joinMeta } from '@dswda/collection';
interface Unit<T extends string | object | unknown> {
  type: string;
  value: T;
}

export type ParserMeta = {
  ast?: object;
  data?: object;
  sql?: string;
  type?: SupportCapacity;
};
interface Ast {
  type: string;
  variant: string;
  statement: Array<any>; // todo... 应该是一个opration的meta
}

// todo... 需要拆分单独单元
interface WhereMeta {
  type: string;
  variant: string;
  operation: string;
  format?: string;
  left: WhereMeta;
  right: WhereMeta;
  name?: string;
  value?: unknown;
}

interface SqlMeta {
  type: string;
  variant: string;
  name?: any;
  map?: Array<SqlMeta>;
  value?: string;
  source?: SqlMeta;
  alias?: string;
  constraint?: { format: string; on: WhereMeta; type: string; variant: string };
}

interface UpdateSetMeta {
  type: string;
  target: SqlMeta;
  value: SqlMeta;
}

export default class Sql {
  parse<T>(sql: T) {
    // debugger;
    const obj: ParserMeta = {
      ast: {},
      sql: '',
      data: {}
    };
    if (!isString(sql)) return obj;
    if (!sql) return {};
    try {
      // @ts-ignore
      const ast = (obj.ast = parser(sql));
      const { data, type } = this.toObject(ast);
      if (!type) return {};
      obj.data = data;
      obj.type = type;
      return obj;
    } catch (error) {
      console.warn('parse sql err::', error);
      // todo... 加入全局err方法
      return {};
    }
  }

  toObject(value: Ast): {
    type?: SupportCapacity;
    data: object;
  } {
    if (
      !isObject(value) ||
      !isArray(value.statement) ||
      !value.statement.length
    )
      return { data: {} };
    const obj: { type: SupportCapacity; data: object } = {
      type: SupportCapacity.SELECT,
      data: {}
    };
    // todo... ast的类型应该是一个opration的meta
    const ast: any = value.statement[0];
    // debugger;
    switch ((ast.variant as string).toLowerCase()) {
      case 'select':
        obj.data = this.processSelect(ast);
        obj.type = SupportCapacity.SELECT;
        break;
      case 'delete':
        obj.data = this.processDelete(ast);
        obj.type = SupportCapacity.DELETE;
        break;
      case 'insert':
        obj.data = this.processInsert(ast);
        obj.type = SupportCapacity.INSERT;
        break;
      case 'update':
        obj.data = this.processUpdate(ast);
        obj.type = SupportCapacity.UPDATE;
        break;
      default:
        return { data: {} };
    }
    return obj;
  }

  processUpdate(ast: any) {
    const obj: {
      from: string;
      set: { [key: string]: any };
      where: any;
    } = {
      from: '',
      set: {},
      where: undefined
    };
    const info = ast.into || {};
    obj.from = info.name;
    if (!obj.from) return {};
    if (isArray(ast.where) && ast.where.length) {
      obj.where = this.processWhere(ast.where[0]);
    }
    if (isArray(ast.set) && !ast.length) {
      obj.set = this.processUpdateSet(ast.set);
    } else {
      // 不设置任何数据，不操作;尽管这样sql检测都不会成功
      return {};
    }
    return obj;
  }

  processUpdateSet(setList: Array<UpdateSetMeta>) {
    const setObj: {
      [key: string]: unknown;
    } = {};
    setList.forEach(item => {
      if (!item.target || !item.target.name) return undefined;
      setObj[item.target.name] = item.value && item.value.value;
    });
    return setObj;
  }

  processInsert(ast: any) {
    const obj: {
      into: string;
      values: Array<{ [key: string]: any }>;
    } = { into: '', values: [] };
    const setValue = (
      k: string,
      valueMeta: { type: string; value?: any; variant: string } | undefined,
      item: object
    ) => {
      if (!valueMeta || !isObject(valueMeta)) return false;
      const { value, variant } = valueMeta;
      switch (variant) {
        // todo... 直解析字符串和数字，其他类型，函数等暂时不解析。
        case 'decimal':
          // @ts-ignore
          item[k] = Number(value);
          break;
        case 'text':
          // @ts-ignore
          item[k] = value;
      }
    };
    const info = ast.into || {};
    const values = ast.result[0].expression;
    obj.into = info.name;
    if (!obj.into || !isArray(info.columns) || !info.columns.length) return {};
    if (!isArray(values)) return {};
    info.columns.forEach((item: any, index: number) => {
      const last = obj.values.pop() || {};
      setValue(item.name, values[index], last);
      obj.values.push(last);
    });
    return obj;
  }

  processDelete(ast: any) {
    const obj: any = {};
    if (!ast.from || !ast.from.name) {
      // 如果from不存在或者格式不对，不处理
      return {};
    }
    obj.from = ast.from.name;
    if (isArray(ast.where) && ast.where.length) {
      obj.where = this.processWhere(ast.where[0]);
    }
    return obj;
  }

  processSelect(ast: any) {
    // todo... group_by having
    const obj: any = {};
    // 优先处理from，如果from不存在，则不处理
    if (ast.from) {
      // 如果from不存在或者格式不对，不处理
      const fromObj = this.processFrom(ast.from);
      if (!isObject(fromObj) || !getLength(fromObj)) return {};
      obj.from = fromObj.from;
      obj.join = fromObj.join;
    } else {
      //  v1.x 缺少from 直接不处理
      return {};
    }
    if (ast.limit) {
      obj.limit = this.processLimit(ast.limit);
    }
    if (ast.order && isArray(ast.order) && ast.order.length) {
      obj.order_by = this.processOrderBy(ast.order);
    }
    if (isArray(ast.result) && ast.result.length) {
      obj.fields = this.processFields(ast.result);
    }

    if (isArray(ast.where) && ast.where.length) {
      obj.where = this.processWhere(ast.where[0]);
    }
    if (ast) return obj;
  }

  processWhere(where: WhereMeta) {
    // todo... v1.x不处理in

    // debugger;
    let whereList: Array<any> = [];
    const toField = (str: string) => {
      if (!str) return '';

      return str.split(',').map(item => {
        if (/["']\w+['"]/g.test(item)) {
          return item.replace(/['"]/g, '');
        } else {
          return Number(item);
        }
      });
    };
    const setValue = (valueMeta: WhereMeta) => {
      if (!valueMeta || !isObject(valueMeta)) return false;
      const { value, variant, name } = valueMeta;
      switch (variant) {
        // todo... 直解析字符串和数字，其他类型，函数等暂时不解析。
        case 'decimal':
          return Number(value);
        case 'text':
          return value;
        case 'column':
          return name || '';
        case 'table':
          return name ? toField(name) : '';
        default:
          return '';
      }
    };
    const add = function (
      where: WhereMeta,
      parent: WhereMeta | null
    ): Array<any> {
      const list: Array<any> = [];
      if (parent && (parent as WhereMeta).operation === 'or') {
        list.push({
          [(where.left as WhereMeta).name as string]: {
            attr: where.operation,
            value: setValue(where.right as WhereMeta)
          }
        });
      } else {
        const last: object = list.length ? list.pop() : {};
        // @ts-ignore
        last[(where.left as WhereMeta).name as string] = {
          attr: where.operation,
          value: setValue(where.right as WhereMeta)
        };
        list.push(last);
      }

      return list;
    };
    const traversal = function (
      where: WhereMeta,
      parent: WhereMeta | null
    ): Array<any> {
      if (!where.left) return [];
      if (!(where.left as WhereMeta).left) {
        const list = add(where, parent);
        if (!parent) {
          whereList = list;
        } else {
          return list;
        }
      }
      // tips: 按照mysql where规则解析 =_=!! 真尴尬！
      const leftList: Array<any> = traversal(where.left as WhereMeta, where);
      const rightList = traversal(where.right as WhereMeta, where);
      if (where && (where as WhereMeta).operation === 'or') {
        if (!parent) {
          whereList = whereList.concat(leftList, rightList);
          return [];
        } else {
          return leftList.concat(rightList);
        }
      } else {
        if (!parent) {
          const last = whereList.pop() || {};
          leftList.concat(rightList).forEach(item => {
            // Object.assign(last, item);
            assignJoin(last, item);
          });
          whereList.push(last);
        } else {
          return [assignJoin(leftList.pop(), rightList.pop())];
          // return [Object.assign(leftList.pop(), rightList.pop())];
        }
      }
      return [];
    };
    traversal(where, null);
    return whereList;
  }

  /**
   * @param from 一个递归的 Unit
   */
  processFrom(from: SqlMeta) {
    const obj: { from: string; join: Array<any> } = { from: '', join: [] };
    const { map = [], source } = from;

    if (from.variant === 'table') {
      // 单表
      obj.from = from!.name || '';
    } else if (from.variant === 'join') {
      // todo... 暂不处理join,和多表
      obj.from = source?.name || '';
      map.forEach(mapMeta => {
        obj.join = [...obj.join, ...this.processFromJoinMeta(mapMeta)];
      });
    }
    return obj;
  }

  processFromJoinMeta(mapMeta: SqlMeta): Array<joinMeta> {
    let on = [];
    const { variant } = mapMeta;
    switch (variant) {
      case JoinType.JOIN:
      case JoinType.LEFT_JOIN:
      case JoinType.RIGHT_JOIN:
        // 连表join eg: from tb1 join tb2  on tb1.a = tb2.a
        if (mapMeta.constraint && mapMeta.constraint.on) {
          on = this.processWhere(mapMeta.constraint.on);
        }
        return [
          {
            name: mapMeta.source?.name,
            on,
            type: variant || JoinType.JOIN
          }
        ];
      case JoinType.CROSS_JOIN:
        // 自然连表 eg: from tb1,tb2
        return [{ name: mapMeta.source?.name }];
      default:
        return [];
    }
  }

  processFromMeta(fromMeta: Unit<string | object>): Array<any> {
    const { value } = fromMeta;
    if (isString(value)) {
      return [value];
    } else {
      const list = this.processFromMeta((value as any).value);
      return list;
    }
  }

  processFields(items: Array<SqlMeta>) {
    let skip = false;
    let fields = [];
    fields = items.map(({ name, variant, alias = '' }) => {
      if (variant === 'start') {
        skip = true;
      }
      return {
        value: name,
        alias
      };
    });
    if (skip) {
      return [];
    } else {
      return fields;
    }
  }

  processOrderBy<
    T extends {
      type: string;
      value: Array<{
        type: string;
        variant: string;
        expression: SqlMeta;
        direction?: string;
      }>;
    }
  >(orderBy: T): object | undefined {
    if (!isArray(orderBy)) return undefined;
    const obj: { sort: string; value: string } = {
      sort: 'asc',
      value: ''
    };
    // @ts-ignore
    const value = orderBy[0];
    obj.sort = value.direction || 'asc';
    obj.value = value.expression.name;
    if (!obj.sort || !obj.value) return {};
    return obj;
  }

  processLimit<
    T extends {
      type: string;
      variant: string;
      start?: SqlMeta;
      offset?: SqlMeta;
    }
  >(limit: T): Array<number> | undefined {
    if (!isObject(limit) || limit.variant !== 'limit') return undefined;
    const limitArr = [];
    if (limit.start && isObject(limit.start) && Number(limit.start.value)) {
      limitArr.push(parseInt(limit.start.value!));
    } else {
      // 没有start，或者start无效时，不用处理offset
      return undefined;
    }
    if (limit.offset && isObject(limit.offset) && Number(limit.offset.value)) {
      limitArr.push(parseInt(limit.offset.value!));
    }
    return limitArr;
  }
}
