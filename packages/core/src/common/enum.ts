import { getEnumValues } from '@dswda/shared';
import { JoinType, WhereField } from '@dswda/types';

export function isWhereFieldType(type: string): type is WhereField {
  return (getEnumValues(WhereField) as string[]).includes(type);
}

export function isJoinType(type: string): type is JoinType {
  return (getEnumValues(JoinType) as string[]).includes(type);
}
