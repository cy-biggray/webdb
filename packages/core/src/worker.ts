import { globalthis } from '@webdb/shared';
globalthis.onmessage = function (e: any) {
  console.log('worker onmessage---', e);
};
// globalthis.postMessage()
