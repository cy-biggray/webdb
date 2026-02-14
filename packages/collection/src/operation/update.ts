import { promise, hasOwn } from '@dswda/shared';
import { WhereManager } from './where';
import { UpdateType, JoinType } from '@dswda/types';
import {
  CustomCursor,
  CursorResult,
  hasCursorValue,
  isCursorRecord,
  updateCursor
} from '../definition/store';
import { WhereRaw } from './where/help';

export function processUpdateLogic(store: IDBObjectStore, option: UpdateType) {
  function updateData(cursor: CustomCursor) {
    return promise(async res => {
      const set = option.set;
      // #endregion
      if (!hasCursorValue(cursor) || !isCursorRecord(cursor.cursorValue)) {
        return res([]);
      }
      const cursorValue = cursor.cursorValue;
      for (const key in set) {
        if (hasOwn(cursorValue, key)) {
          cursorValue[key] = set[key];
        }
      }
      try {
        await updateCursor(cursor.cursor!, cursorValue).then(res);
      } catch (error) {
        return [];
      }
    });
  }
  async function updateScheduler(
    cursor: CustomCursor,
    WhereRaw: WhereRaw[]
  ): Promise<CursorResult> {
    // #endregion
    if (!cursor) return [];

    if (WhereRaw.length) {
      for (let index = 0; index < WhereRaw.length; index++) {
        const raw = WhereRaw[index];
        if (cursor.cursorValue !== raw.originValue) {
          return [];
        }
      }
      await updateData(cursor);
      return [];
    }
    await updateData(cursor);
    return [];
  }
  const whereInstance = new WhereManager(
    option.where!,
    store,
    JoinType.INNER_JOIN,
    undefined,
    updateScheduler
  );
  // #endregion
  return whereInstance.execute();
}
