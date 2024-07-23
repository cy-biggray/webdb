import { promise, extend, hasOwn } from '@webdb/shared';
import { WhereManager } from './where';
import { UpdateType } from '.';
import { CustomCursorValue, updateCursor } from '../defination/store';
import { WhereRaw } from './where/help';
import { JoinType } from '@webdb/core';

export function processUpdateLogic(
  store: IDBObjectStore,
  option: UpdateType
): Promise<any> {
  async function updateScheduler(
    cursor: CustomCursorValue,
    WhereRaw: WhereRaw[]
  ): Promise<Array<object>> {
    if (!cursor) return [];
    function updateData() {
      return promise(async (res, rej) => {
        const set = option.set;
        if (!hasOwn(cursor, 'cursorValue')) {
          return res!([]);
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
    if (WhereRaw.length) {
      for (let index = 0; index < WhereRaw.length; index++) {
        const raw = WhereRaw[index];
        if (cursor.cursorValue !== raw.originValue) {
          return [];
        }
      }
      await updateData();
      return [];
    }
    await updateData();
    return [];
  }
  const whereInstance = new WhereManager(
    option.where!,
    store,
    JoinType.INNER_JOIN,
    undefined,
    updateScheduler
  );
  return whereInstance.execute();
}
