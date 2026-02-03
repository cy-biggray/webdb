import { JoinType } from '@dswda/types';

export function isInnerJoin(type: string) {
  return type === JoinType.INNER_JOIN;
}

export function isCrossJoin(type: string) {
  return type === JoinType.CROSS_JOIN;
}

export function isLeftJoin(type: string) {
  return type === JoinType.LEFT_JOIN || type === JoinType.LEFT_OUT_JOIN;
}

export function isRightJoin(type: string) {
  return type === JoinType.RIGHT_JOIN || type === JoinType.RIGHT_OUT_JOIN;
}

export function isEqualJoin(type: string) {
  return isInnerJoin(type) || isCrossJoin(type);
}
