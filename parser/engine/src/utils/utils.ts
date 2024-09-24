import path, { posix, win32 } from 'path';
import fs, { rmSync } from 'fs';
import { DependenceWhat } from '..';

export type NormalizePath = (filename: string) => string;

const normalizePath: NormalizePath = function normalizePath(filename: string) {
  return filename.split(win32.sep).join(posix.sep);
};

function getAbsolutePath(filePath: string) {
  if (filePath.startsWith('./')) {
    return path.resolve(process.cwd(), filePath);
  }
  return filePath;
}

function writeFileSync(directory: string, filename: string, data: string) {
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
  const filePath = path.join(directory, filename);
  fs.writeFileSync(filePath, data);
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

function cleanResource(filePath: string, recursive = true) {
  if (!fs.existsSync(filePath)) return false;
  const stat = fs.statSync(filePath);
  if (stat.isFile()) {
    fs.unlinkSync(filePath);
    return true;
  } else if (stat.isDirectory()) {
    try {
      rmSync(filePath, { recursive });
      return true;
    } catch (error) {
      throw new Error(
        `Failed to delete a directory. path: ${filePath}.  stack: ${printCallStack()}`
      );
    }
  } else {
    return true;
  }
}

function extraSopeCode(code) {
  const reg = /\{([\s\S]*?)\}/g;
  let match;
  let jsCode = '';
  let codeIndex = 1;
  // 提取所有动作部分
  while ((match = reg.exec(code)) !== null) {
    const actionCode = match[1];
    jsCode += `// Action ${codeIndex}\n`;
    jsCode += `${actionCode.trim()}\n\n`;
    codeIndex++;
  }
  return jsCode;
}

export {
  extraSopeCode,
  cleanResource,
  getAbsolutePath,
  mergeWhat,
  printCallStack,
  writeFileSync,
  normalizePath
};
