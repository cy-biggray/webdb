const { message, message } = require('@dswda/service-utils');
const { cli } = require('../bin/parser-cli');

(() => {
  try {
    cli().finally(() => message('\n update success!!'));
  } catch (error) {
    message('\n update fail, error:' + error);
  }
})();
