import { getEnumValues } from '@dswda/shared';
import { JoinType, WhereField } from '@dswda/types';

export enum UseModel {
  WORKER = 'worker',
  NORMAL = 'normal'
}
// 删除参数的类型
export enum ParameterReturnType {
  UNDEF = 0,
  PARAM = 1,
  ERR = 2
}

export function isWhereFieldType(type: string) {
  return (getEnumValues(WhereField) as string[]).includes(type);
}

export function isJoinType(type: string) {
  return (getEnumValues(JoinType) as string[]).includes(type);
}
