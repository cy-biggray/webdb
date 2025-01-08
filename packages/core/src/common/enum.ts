import { getEnumValues } from '@dswda/shared';
import { JoinType, WhereField } from '@dswda/types';

export function isWhereFieldType(type: string) {
  return (getEnumValues(WhereField) as string[]).includes(type);
}

export function isJoinType(type: string) {
  return (getEnumValues(JoinType) as string[]).includes(type);
}
