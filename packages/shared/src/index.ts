export function f1(name: string): void {
  console.log('this is shared fn f1 ' + name);
}

export const f2 = () => {
  console.log('this is shared f1 fn');
};
console.log('this is shared module');

const cc = '3333';

const aa = 'ddd';
