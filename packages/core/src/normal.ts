// import WebWorker from 'web-worker:./worker.ts';
import WebWorker from './worker';

let worker: Worker;

export const processWorker = () => {};

export const processNormal = () => {};

export function initWorker() {
  /*eslint-disable */
   worker = new WebWorker();
  worker.onmessage = function(e) {
  }

  setTimeout(() => {
    worker.postMessage([{a:1}])

  }, 4000);
  return worker;
}

