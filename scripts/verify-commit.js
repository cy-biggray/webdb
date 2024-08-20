const chalk = require('chalk');
const { log, readFile } = require('./utils');
debugger;
const msgPath = process.env.GIT_PARAMS;
const msg = readFile(msgPath);
const message = [
  {
    type: 'build',
    note: '构建项目',
    eg: `build: 构建xxx项目 | build(xxx): 构建xxx项目`
  },
  {
    type: 'chore',
    note: '零散的事情/构建过程或辅助工具的变动',
    eg: `chore: 新增xxx构建方法 | chore(xxx): 新增xxx构建方法`
  },
  {
    type: 'ci',
    note: '持续集成相关',
    eg: `ci: 新增了jekins的xxx | ci(xxx): 新增了jekins的xxx`
  },
  {
    type: 'docs',
    note: '文档更新',
    eg: `docs: 更新了md文件中关于xxx的内容 | docs(xxx): 更新了md文件中关于xxx的内容`
  },
  {
    type: 'feat',
    note: '新增的内容|新的需求开发...',
    eg: `feat: 增加xxx功能的函数 | feat(xxx): 增加xxx功能的函数`
  },
  {
    type: 'fix',
    note: '修复bug等',
    eg: `fix: 修复了关于xxx的bug | fix(xxx): 修复了关于xxx的bug`
  },
  {
    type: 'merge',
    note: '代码分支相关的',
    eg: `merge: 合并了xxx分支代码 | merge(xxx): 合并了xxx分支代码`
  },
  {
    type: 'perf',
    note: '性能相关',
    eg: `perf:优化了xxx的功能 | perf(xxx):优化了xxx的功能`
  },
  {
    type: 'refactor',
    note: '代码重构相关',
    eg: `refactor: 重构了关于xxx功能的部分代码 | refactor(xxx): 重构了关于xxx功能的部分代码`
  },
  {
    type: 'revert',
    note: '还原',
    eg: `revert: 还原，回退了关于xxx功能的代码 | revert(xxx): 还原，回退了关于xxx功能的代码`
  },
  {
    type: 'style',
    note: '代码格式修改(非css样式)',
    eg: `style: 优化了eslint的xxx格式内容 | style(xxx): 优化了eslint的xxx格式内容`
  },
  {
    type: 'test',
    note: '测试用例相关',
    eg: `test: 增加了xxx功能的用例代码 | test(xxx): 增加了xxx功能的用例代码`
  }
];

const reg = new RegExp(
  `^(${message.filter(meta => meta.type).join('|')})(\\(.+\\))?: .{1,50}`
);
if (!reg.test(msg)) {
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
    message.map(meta => ({
      [chalk.cyan('注释')]: meta.note,
      [chalk.cyan('commit: description')]: meta.eg
    }))
  );
  process.exit(1);
} else {
  console.log('111111111111111111111111');
  process.exit(1);
}
