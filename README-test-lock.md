# 测试 lock

import ReadWriteLock from './lock';
const lock = ReadWriteLock.getLock();

const arr = [
  'select',
  'select',
  'update',
  'select',
  'update',
  'update',
  'insert'
];
async function test(name: string, i: number) {
  await lock.lock(name);
  console.log('this is 1111---name is::: ', name, ' index is ::', i);
  // setTimeout(() => {
  lock.unLock(name);
  console.log('lxh---执行完成::::', name);
  // }, 2000);
}
for (let index = 0; index < arr.length; index++) {
  test(arr[index], index);
}

setTimeout(async () => {
  console.log('lxh---执行:::新的一轮:::');
  await lock.lock('select');
  setTimeout(() => {
    lock.unLock('select');
    console.log('lxh---执行完成::::', 'select');
  }, 2000);
}, 14000);
