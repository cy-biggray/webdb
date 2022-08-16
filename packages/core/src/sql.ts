/**
 * https://github.com/JavaScriptor/js-sql-parser
 * 准备改写，目前的数据结构parse不太符合;
 * v1.x先这么写着吧，v2.x接入多表时一起修改
 */
// @ts-ignore
import parser from 'js-sql-parser';
import { isArray, isObject, isString } from '@webdb/shared';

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
    const obj: { ast: object; data: object; sql: string } = {
      ast: {},
      sql,
      data: {}
    };
    if (!sql) return false;
    try {
      const ast = (obj.ast = parser.parse(sql));
      obj.data = this.toObject(ast);
      return obj;
    } catch (error) {
      console.log('lxh---error:::', error);
      return {};
    }
  }

  stringify(ast: object) {
    try {
      return parser.stringify(ast);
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
      default:
        return {};
    }
    return obj;
  }

  processSelect(ast: any) {
    // debugger;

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
      console.log('lxh--ffgfgf  ', obj.where);
    }
    if (ast) return obj;
  }

  processWhere(where: WhereUnit) {
    debugger;
    // todo... v1.x不处理in
    let whereList: Array<any> = [];

    const add = function (
      where: WhereUnit,
      parent: WhereUnit | null
    ): Array<any> {
      // if (!whereList.length) {
      //   whereList.push({
      //     [(where.left as Unit<string>).value]: {
      //       attr: where.operator,
      //       value: (where.right as Unit<unknown>).value
      //     }
      //   });
      // } else {
      const wherelist: Array<any> = [];
      if (parent && (parent as WhereUnit).operator === 'or') {
        whereList.push({
          [(where.left as Unit<string>).value]: {
            attr: where.operator,
            value: (where.right as Unit<unknown>).value
          }
        });
      } else {
        const last: object = whereList.pop();
        last[(where.left as Unit<string>).value] = {
          attr: where.operator,
          value: (where.right as Unit<unknown>).value
        };
        whereList.push(last);
      }
      // undefined
      // }
      return wherelist;
    };
    // Unit<unknown>
    const traversal = function (
      where: WhereUnit,
      parent: WhereUnit | null
    ): Array<any> {
      if (!where.left) return [];
      if (!(where.left as WhereUnit).left) {
        return add(where, parent);
      }
      const leftList: Array<any> = traversal(where.left as WhereUnit, where);
      const rightList = traversal(where.right as WhereUnit, where);
      if (parent && (parent as WhereUnit).operator === 'or') {
        whereList = whereList.concat(leftList, rightList);
      } else {
        if (!whereList.length) {
          whereList.push(...leftList, ...rightList);
        } else {
          const last: object = whereList.pop();
          leftList.concat(rightList).forEach(item => {
            Object.assign(last, item);
          });
          whereList.push(last);
        }
      }
      return [];
    };
    traversal(where, null);
    console.log('lxh---wherelist', whereList);
    return whereList;
    // if ((where as WhereUnit).left) {
    //   const { left } = where as WhereUnit;
    //   if (
    //     (left as WhereUnit).left &&
    //     (left as WhereUnit).left.type === 'Identifier'
    //   ) {
    //     add(left as WhereUnit);
    //   } else {
    //     this.processWhere((left as WhereUnit).left);
    //   }
    // }
  }

  processWhereLeft(left: WhereUnit | Unit<any>) {
    if ((left as WhereUnit).left) {
      console.log('lxh---left:::', left);
    } else {
      return (left as Unit<any>).value;
    }
  }

  /**
   * @param from 一个递归 unit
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
    console.log(items);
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

//                              center
//                left          =           right

//        a   =  1  or   b =  2           c =  3  and   d=4

//
