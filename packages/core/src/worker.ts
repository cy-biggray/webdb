import { globalthis, promise } from '@webdb/shared';
import { activeStore } from '.';

export const requestList = [];

globalthis.onmessage = function (e: any) {
  console.log('worker onmessage---', e);
  const { message, id, type } = e.data;
};
// globalthis.postMessage()
