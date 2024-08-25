const chalk = require('chalk');
const { log } = require('./utils');
const { COMMIT_MESSAGE } = require('./constants');
const commitMessage = process.env.COMMIT_MSG;

const reg = new RegExp(
  `^(${COMMIT_MESSAGE.map(meta => meta.type).join('|')})(\\(.+\\))?: .{1,50}`
);
if (!reg.test(commitMessage)) {
  log(
    chalk.red(
      ` Incorrect submission format\n` +
        `
        Please submit in the correct format. eg:\n
        git commit -m feat: 新增了xxx的功能方法
        `
    )
  );
  console.table(
    COMMIT_MESSAGE.map(meta => ({
      [chalk.cyan('注释')]: meta.note,
      [chalk.cyan('commit: description')]: meta.eg
    }))
  );
  process.exit(1);
}
