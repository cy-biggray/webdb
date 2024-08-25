import { isString } from './utils';

/**
 * eg: setFieldAs('a') : a
 *     setFieldAs('a,a(1)') : a(2)
 *     setFieldAs('a,a(1),a(4),a(2)') : a(5)
 * 设置重复名称的名称
 * @param name string
 * @returns
 */
export function setFieldAs(name: string, converField = '', identifier = ',') {
  // debugger;
  if (!isString(name)) return '';
  // const reg = new RegExp(
  //   `${identifier}?(?<name>(${converField || '\\w'})+?)(\\.\\((?<i>\\d+)\\))?`,
  //   'g'
  // );
  const reg = new RegExp(
    `${identifier}?(?<name>(${converField || '\\w'})+?)(\\((?<i>\\d+)\\))?`,
    'g'
  );
  let result: RegExpExecArray | null;
  let n = 0;
  let field = '';
  while ((result = reg.exec(name)) !== null) {
    if (!field) field = result.groups!.name;
    n = Math.max(n, Number(result.groups!.i || 0));
  }
  return `${field || name}(${++n})`;
}
