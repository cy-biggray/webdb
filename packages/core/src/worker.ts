import { globalthis, promise } from '@webdb/shared';
import { activeStore } from '.';

export const requestList = [];

globalthis.onmessage = function (e: any) {
  const { message, id, type } = e.data;
};

export default globalthis;
// globalthis.postMessage()
