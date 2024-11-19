const { actionConfig } = require('../constants/config');
const { prompts } = require('enquirer');
const { exec } = require('@dswda/service-utils/fs');
const chalk = require('chalk');
chalk.level = 1;

const message = msg => console.log(chalk.cyan(msg));

message('\n selection function start: \n');

const functions = Object.keys(actionConfig);

async function cli() {
  const prompt = new prompts.MultiSelect({
    name: 'function list',
    message: 'select your function',
    choices: functions.map(fn => ({ name: fn, value: fn }))
  });
  return prompt
    .run()
    .then(async answers => {
      // const choices = answers.choices;
      await compiler(answers);
    })
    .catch(err => {
      throw new Error('operation failure', err);
    });
}

async function compiler(choices) {
  let fnStr = '';
  if (Array.isArray(choices)) {
    fnStr = choices.join(',');
  }
  await exec(`npm run compiler-file -- -f=${fnStr}`);
}

module.exports = { cli };
