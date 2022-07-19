import webWorker from 'web-worker:./worker.ts';

let worker: Worker;

export const processWorker = () => {};

export const processNormal = () => {};

export function initWorker() {
  /*eslint-disable */
   worker = new webWorker();
  worker.onmessage = function(e) {
  }

  setTimeout(() => {
    console.log('lxh---发送数据')
    worker.postMessage([{a:1}])

  }, 4000);
  return worker;
}

