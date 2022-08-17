/**
 * https://github.com/JavaScriptor/js-sql-parser
 * 准备改写，目前的数据结构parse不太符合;
 * v1.x先这么写着吧，v2.x接入多表时一起修改
 */
// @ts-ignore
// import parser from 'js-sql-parser';
import { err, isArray, isObject, isString } from '@webdb/shared';
// const parser = require('./sqlParser');

// @ts-ignore
import parser from 'sqlite-parser';
interface Unit<T extends string | object | unknown> {
  type: string;
  value: T;
}

interface WhereUnit {
  type: string;
  operator: string;
  left: Unit<unknown> | WhereUnit;
  right: Unit<unknown> | WhereUnit;
}

interface FieldUnit<T extends string | object | unknown> extends Unit<T> {
  alias?: string | undefined;
  hasAs?: string | undefined;
}

export default class Sql {
  parse(sql: string) {
    // debugger;
    const obj: { ast: object; data: object; sql: string } = {
      ast: {},
      sql,
      data: {}
    };
    if (!sql) return false;
    try {
      // const ast = (obj.ast = parser.parse(sql));
      const ast = (obj.ast = parser(sql));
      console.log('lxh---ast::---:', ast);
      obj.data = this.toObject(ast);
      return obj;
    } catch (error) {
      console.warn('parse sql err::', error);
      // todo... 加入全局err方法
      return {};
    }
  }

  stringify(ast: object) {
    try {
      // return parser.stringify(ast);
    } catch (error) {
      return undefined;
    }
  }

  toObject(ast: any) {
    if (!isObject(ast) || !isObject(ast.value)) return {};
    console.log('lxh---ast::', ast, parser.stringify(ast));
    let obj = {};
    // debugger;
    switch ((ast.value.type as string).toLowerCase()) {
      case 'select':
        obj = this.processSelect(ast.value);
        break;
      case 'delete':
        obj = this.processDelete(ast.value);
        break;
      default:
        return {};
    }
    console.log('lxh---obj::', obj);
    return obj;
  }

  processDelete(ast: any) {
    console.log('lxh---delete:::', ast);
    return {};
  }

  processSelect(ast: any) {
    // todo... group_by having
    const obj: any = {};
    // 优先处理from，如果from不存在，则不处理
    if (ast.from) {
      // 如果from不存在或者格式不对，不处理
      const from = this.processFrom(ast.from);
      if (!isArray(from) || !from?.length) return {};
      obj.from = from;
    } else {
      //  v1.x 缺少from 直接不处理
      return {};
    }
    if (ast.limit) {
      obj.limit = this.processLimit(ast.limit);
    }
    if (ast.orderBy) {
      obj.order_by = this.processOrderBy(ast.orderBy);
    }
    if (ast.selectItems) {
      obj.fields = this.processFields(ast.selectItems);
    }

    if (ast.where) {
      obj.where = this.processWhere(ast.where);
    }
    if (ast) return obj;
  }

  processWhere(where: WhereUnit) {
    // todo... v1.x不处理in

    // debugger;
    let whereList: Array<any> = [];

    const add = function (
      where: WhereUnit,
      parent: WhereUnit | null
    ): Array<any> {
      const list: Array<any> = [];
      if (parent && (parent as WhereUnit).operator === 'or') {
        list.push({
          [(where.left as Unit<string>).value]: {
            attr: where.operator,
            value: (where.right as Unit<unknown>).value
          }
        });
      } else {
        const last: object = list.length ? list.pop() : {};
        last[(where.left as Unit<string>).value] = {
          attr: where.operator,
          value: (where.right as Unit<unknown>).value
        };
        list.push(last);
      }

      return list;
    };
    const traversal = function (
      where: WhereUnit,
      parent: WhereUnit | null
    ): Array<any> {
      if (!where.left) return [];
      if (!(where.left as WhereUnit).left) {
        return add(where, parent);
      }
      // tips: 按照mysql where规则解析
      const leftList: Array<any> = traversal(where.left as WhereUnit, where);
      const rightList = traversal(where.right as WhereUnit, where);
      if (where && (where as WhereUnit).operator === 'or') {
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
            Object.assign(last, item);
          });
          whereList.push(last);
        } else {
          return [Object.assign(leftList.pop(), rightList.pop())];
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
  processFrom(from: Unit<Array<any>>) {
    // todo... 暂不处理join
    const list = from.value;
    if (!list.length) return [];
    let fieldList: Array<any> = [];
    for (let index = 0; index < list.length; index++) {
      const meta = this.processFromMeta(list[index]);
      fieldList = fieldList.concat(meta);
    }
    return fieldList;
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

  processFields(items: { type: string; value: Array<FieldUnit<unknown>> }) {
    let skip = false;
    let fields = [];
    fields = items.value.map(({ value, alias = undefined }) => {
      if (value === '*') {
        skip = true;
      }
      return {
        value,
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
        sortOpt: string;
        type: string;
        value: Unit<string | object> | string | undefined;
      }>;
    }
  >(orderBy: T): object | undefined {
    if (!isArray(orderBy.value)) return undefined;
    const obj: { sort: string; value: string } = {
      sort: 'asc',
      value: ''
    };
    const value = orderBy.value[0];
    obj.sort = value.sortOpt;
    if (isObject(value.value)) {
      obj.value = (value.value! as Unit<string>).value;
    } else {
      obj.value = value.value as string;
    }
    if (!obj.sort || !obj.value) return {};
    return obj;
  }

  processLimit<T extends { type: string; value: string | Array<number> }>(
    limit: T
  ): Array<number> | undefined {
    if (!isObject(limit) || limit.type !== 'limit') return undefined;
    return isArray(limit)
      ? (limit as unknown as Array<number>)
      : Number(limit)
      ? ([limit] as unknown as Array<number>)
      : undefined;
  }
}
