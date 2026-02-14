const chalk = require('chalk');
const { execSync } = require('child_process');

function getChangedFiles(command) {
  const output = execSync(command, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe']
  }).trim();

  if (!output) {
    return [];
  }

  return output
    .split(/\r?\n/)
    .map(item => item.trim())
    .filter(Boolean);
}

function main() {
  const stagedFiles = new Set(
    getChangedFiles('git diff --name-only --cached --diff-filter=ACMR')
  );
  const unstagedFiles = new Set(getChangedFiles('git diff --name-only'));
  const conflictedFiles = Array.from(stagedFiles).filter(file =>
    unstagedFiles.has(file)
  );

  if (!conflictedFiles.length) {
    return;
  }

  console.error(
    chalk.red(
      '检测到同一个文件同时存在 staged 和 unstaged 改动，已阻止本次提交。'
    )
  );
  console.error(
    chalk.yellow(
      '这类状态会触发 lint-staged 的 stash/restore，容易让提交后工作区出现“改动回弹”的错觉。'
    )
  );
  console.error(
    '\n请先处理这些文件，再重新提交:\n' +
      conflictedFiles.map(file => `- ${file}`).join('\n')
  );
  process.exit(1);
}

main();
