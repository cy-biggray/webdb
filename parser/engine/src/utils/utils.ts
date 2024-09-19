import path from 'path';
import { DependenceWhat } from '..';

function getAbsolutePath(filePath: string) {
  if (filePath.startsWith('./')) {
    return path.resolve(process.cwd(), filePath);
  }
  return filePath;
}

function mergeWhat(
  fromWhat: Array<DependenceWhat>,
  toWhat: Array<DependenceWhat>
) {
  const fMap = new Map();
  fromWhat.forEach(what => {
    fMap.set(what.binding, what.type);
  });
  for (let index = 0; index < toWhat.length; index++) {
    const what = toWhat[index];
    if (fMap.has(what.binding) && fMap.get(what.binding) === what.type) {
      continue;
    }
    fromWhat.push(what);
  }
  return fromWhat;
}

function printCallStack() {
  try {
    throw new Error();
  } catch (e) {
    console.log(e.stack());
  }
}
export { getAbsolutePath, mergeWhat, printCallStack };
