import { globalthis } from '@webdb/shared';
import webWorker from 'web-worker:./worker.ts';

let worker: Worker;
const WORKER_URL = './worker.ts';
// todo... 正常的(非worker执行方法)
export function initWorker(url: string | undefined = WORKER_URL) {
  /*eslint-disable */
  console.log('lxh---glolboa---',globalthis,typeof Worker)
   worker = new webWorker();
  //  worker.postMessage([])
  worker.onmessage = function(e) {
  }

  setTimeout(() => {
    console.log('lxh---发送数据')
    worker.postMessage([{a:1}])

  }, 4000);
  return worker;
}

