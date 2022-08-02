import { createDb } from '@webdb/core';

export const testfn = () => {
  console.log('this is testfn fn...');
};
export const initDb = createDb;
console.log('lxh---this is webdb module');
